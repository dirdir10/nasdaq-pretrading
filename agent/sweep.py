"""Parameter sweep on the full back-test candidates (honest, out-of-sample).

For every candidate of the 2-year back-test, real 1-minute bars 09:30-16:00 are
fetched once, and the trade is re-simulated with many alternative rules:
stop width (x daily ATR), target (in R), exit time, entry (break of the
pre-market high vs. buy at the open), and simple filters.

Rules are chosen on the FIRST year only (train) and then reported on the
SECOND year (test), which the choice never saw. Output: backtest_full/sweep.json.
"""
from __future__ import annotations

import gzip
import io
import itertools
import time
from datetime import date

import numpy as np
import pandas as pd

from .util import hhmm, log, now_ny

STOP_K = [0.25, 0.35, 0.5, 0.75, 1.0, 1.5]
TARGET_R = [1.0, 1.5, 2.0, 3.0, 4.0]
ENDS = ["11:00", "12:00", "16:00"]
MODES = ["breakout", "open"]
ENTRY_UNTIL = "10:30"


def _sim(o, h, l, c, t_min, entry, atr, k, tr, end_min, mode, cost_pct):
    """Vectorised single trade. t_min = minutes since 09:30 for every bar."""
    n = int(np.searchsorted(t_min, end_min, side="right"))
    if n == 0:
        return None
    o, h, l, c = o[:n], h[:n], l[:n], c[:n]
    if mode == "open":
        i, fill = 0, o[0]
    else:
        lim = int(np.searchsorted(t_min[:n], 60, side="right"))  # entry valid until 10:30
        hit = np.nonzero(h[:lim] >= entry)[0]
        if len(hit) == 0:
            return 0.0, False, "no_trigger"
        i = int(hit[0])
        fill = max(entry, o[i])
    stop = fill - k * atr
    R = fill - stop
    if R <= 0:
        return None
    target = fill + tr * R
    hs = np.nonzero(l[i:] <= stop)[0]
    ht = np.nonzero(h[i:] >= target)[0]
    js = hs[0] if len(hs) else 10 ** 9
    jt = ht[0] if len(ht) else 10 ** 9
    if js == 10 ** 9 and jt == 10 ** 9:
        px, res = c[-1], "timeout"
    elif js <= jt:
        j = i + js
        px, res = (min(stop, o[j]) if js > 0 else stop), "stop"
    else:
        px, res = target, "target"
    r = (px - fill) / R - fill * cost_pct / 100 / R
    return float(r), True, res


def run_sweep(cfg, store, provider) -> dict:
    t0 = time.monotonic()
    raw = store.read_bytes("backtest_full/candidates.csv.gz")
    if raw is None:
        raise RuntimeError("run the full back-test first (backtest_full/candidates.csv.gz missing)")
    df = pd.read_csv(io.BytesIO(gzip.decompress(raw)))
    df = df[df["entry"].notna() & df["atr_pct"].notna() & df["last_price"].notna()].copy()
    df["date"] = pd.to_datetime(df["date"]).dt.date
    df["prev_close"] = df["last_price"] / (1 + df["gap_pct"] / 100)
    df["atr_usd"] = df["atr_pct"] / 100 * df["prev_close"]
    cost = cfg["montecarlo"]["cost_pct"]
    days = sorted(df["date"].unique())
    split = days[len(days) // 2]
    combos = list(itertools.product(MODES, STOP_K, TARGET_R, ENDS))
    ends_min = {e: (hhmm(date(2000, 1, 3), e) - hhmm(date(2000, 1, 3), "09:30")).total_seconds() / 60 - 1 for e in ENDS}
    rows = []
    store.write({"backtest_full/sweep_progress.json": {"state": "running", "updated": now_ny().isoformat(timespec="seconds"),
                                                        "message": f"{len(df)} מועמדים, {len(combos)} כללים"}}, "sweep start")
    for di, d in enumerate(days):
        g = df[df["date"] == d]
        try:
            bars = provider.minute_bars(list(g["symbol"].unique()), hhmm(d, "09:30"), hhmm(d, "16:00"))
        except Exception as e:  # noqa: BLE001
            log.warning("bars %s: %s", d, e)
            continue
        for _, cnd in g.iterrows():
            b = bars[bars["symbol"] == cnd["symbol"]].sort_values("t")
            if b.empty:
                continue
            t_min = ((b["t"] - hhmm(d, "09:30")).dt.total_seconds() / 60).to_numpy()
            o, h, l, c = (b[x].to_numpy(float) for x in ("o", "h", "l", "c"))
            res = {}
            for mode, k, tr, e in combos:
                out = _sim(o, h, l, c, t_min, cnd["entry"], cnd["atr_usd"], k, tr, ends_min[e], mode, cost)
                if out is not None:
                    res[f"{mode}|{k}|{tr}|{e}"] = out[0]
            rows.append({"date": d, "symbol": cnd["symbol"], "picked": bool(cnd["picked"]), "gap_pct": cnd["gap_pct"],
                         "pm_vol_pct_avg": cnd["pm_vol_pct_avg"], "last_price": cnd["last_price"],
                         "strength": cnd["strength"], "score": cnd["score"], "catalyst_type": cnd["catalyst_type"],
                         "regime": cnd["regime"], "dilution_flag": cnd["dilution_flag"], **res})
        if di % 50 == 0:
            log.info("sweep %d/%d days", di, len(days))
    R = pd.DataFrame(rows)
    keys = [f"{m}|{k}|{tr}|{e}" for m, k, tr, e in combos]
    train, test = R[R["date"] < split], R[R["date"] >= split]

    def ev(frame, key):
        x = frame[key].dropna()
        return (round(float(x.mean()), 4) if len(x) else None, int(len(x)), round(float((x > 0).mean() * 100), 1) if len(x) else None)

    def table(frame_tr, frame_te, label_filter):
        out = []
        for kk in keys:
            a, na, wa = ev(frame_tr, kk)
            b_, nb, wb = ev(frame_te, kk)
            m, k, tr, e = kk.split("|")
            out.append({"rule": kk, "entry": m, "stop_atr": float(k), "target_r": float(tr), "exit": e,
                        "train_ev_r": a, "train_n": na, "test_ev_r": b_, "test_n": nb, "test_pos_pct": wb, "filter": label_filter})
        return sorted(out, key=lambda x: -(x["train_ev_r"] if x["train_ev_r"] is not None else -9))

    filters = {
        "כל המועמדים": lambda f: f,
        "רק ההמלצות": lambda f: f[f["picked"]],
        "פער 4-10%": lambda f: f[f["gap_pct"] < 10],
        "פער 4-10%, נפח בוקר < 25% מהממוצע": lambda f: f[(f["gap_pct"] < 10) & (f["pm_vol_pct_avg"] < 25)],
        "מחיר מעל $10": lambda f: f[f["last_price"] >= 10],
        "מבנה בוקר ≥ 6": lambda f: f[f["strength"] >= 6],
        "פער < 10%, מחיר ≥ $10, מבנה ≥ 6": lambda f: f[(f["gap_pct"] < 10) & (f["last_price"] >= 10) & (f["strength"] >= 6)],
        "בלי דילול": lambda f: f[~f["dilution_flag"].fillna(False).astype(bool)],
    }
    results = {}
    best = []
    for name, fn in filters.items():
        tb = table(fn(train), fn(test), name)
        results[name] = tb[:12]
        best.append(tb[0])
    # the single honest choice: best rule+filter on TRAIN, reported on TEST
    best = sorted([b for b in best if b["train_n"] >= 100], key=lambda x: -x["train_ev_r"])
    current = {f: next((r for r in table(fn(train), fn(test), f) if r["rule"] == "breakout|0.35|2.0|11:00"), None)
               for f, fn in [("כל המועמדים", filters["כל המועמדים"]), ("רק ההמלצות", filters["רק ההמלצות"])]}
    out = {"generated_at": now_ny().isoformat(timespec="seconds"), "candidates": int(len(R)),
           "train": {"from": str(days[0]), "to": str(split), "n": int(len(train))},
           "test": {"from": str(split), "to": str(days[-1]), "n": int(len(test))},
           "chosen_on_train": best[:8], "current_rule": current, "by_filter": results,
           "minutes": round((time.monotonic() - t0) / 60, 1),
           "note": "הכלל נבחר לפי שנה ראשונה בלבד (train) ונבדק על שנה שנייה (test). רק תוצאת ה-test משקפת ביצועים צפויים."}
    store.write({"backtest_full/sweep.json": out,
                 "backtest_full/sweep_progress.json": {"state": "done", "updated": now_ny().isoformat(timespec="seconds")}},
                "sweep done")
    buf = io.BytesIO()
    with gzip.GzipFile(fileobj=buf, mode="wb") as gz:
        gz.write(R.to_csv(index=False).encode("utf-8"))
    store.write_bytes("backtest_full/sweep_rows.csv.gz", buf.getvalue(), "sweep rows")
    return out
