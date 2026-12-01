"""Full back-test over the last ~2 years (skill 14, long version).

Every trading day is replayed as at the final scan (09:01 New York, data up to 08:45),
using only information available then. For EVERY analysed candidate (not just the
picks) the real outcome between 09:30 and 11:00 is recorded, so the analysis can
show whether the selection adds value and what to improve.

* Resumable: results are saved month by month in the data branch
  (backtest_full/months/YYYY-MM.json); a new run continues where the last one stopped.
* Time budget: a GitHub job may run 6 hours; the run stops after `budget_min`
  minutes and the workflow starts itself again.
* Polite: pauses 06:55-09:35 New York on trading days so the live morning run has
  the Alpaca request limit to itself.
"""
from __future__ import annotations

import copy
import gzip
import hashlib
import io
import json
import os
import time
from datetime import date, datetime, timedelta

import numpy as np
import pandas as pd

from . import data as D
from .features import stats_as_of
from .pipeline import Context, MorningRun
from .trade import simulate_outcome
from .util import NY, SimClock, hhmm, log, now_ny

PREFIX = "backtest_full"
KEEP = ["symbol", "name", "sector", "picked", "rank", "skip_reason", "score", "p_model", "p_target", "p_stop",
        "p_trigger", "p_timeout", "ev_r", "neighbors_win_rate", "entry", "stop", "target", "risk_pct",
        "last_price", "gap_pct", "pm_volume", "pm_dollar_vol", "pm_vol_pct_avg", "strength", "above_vwap",
        "dist_from_pm_high_pct", "atr_pct", "catalyst_type", "catalyst_score", "dilution_flag", "qqq_gap_pct",
        "regime", "regime_mult", "dist_52w_high_pct", "gap_cont_rate", "shares", "est_loss", "position_cost"]


def strategy_id(cfg: dict) -> str:
    """Fingerprint of the trading rule: results of another rule are never mixed in."""
    from .learn import LIB_VERSION
    key = {"plan": cfg["plan"], "filters": cfg["filters"], "window_end": cfg["schedule"]["window_end"],
           "entry_until": cfg["schedule"].get("entry_valid_until"), "mc": cfg["montecarlo"], "lib": LIB_VERSION}
    return hashlib.sha1(json.dumps(key, sort_keys=True).encode()).hexdigest()[:10]


def rule_text(cfg: dict) -> str:
    p, f, s = cfg["plan"], cfg["filters"], cfg["schedule"]
    return (f"כניסה בפריצת שיא הבוקר עד {s.get('entry_valid_until', '10:30')}; סטופ {p['stop_atr_frac']}×ATR"
            f"{' (או VWAP, הקרוב)' if p.get('stop_mode', 'closest') != 'atr' else ''}; יעד {p['target_r']}R; "
            f"יציאה עד {s['window_end']}; פער {f['min_gap_pct']}–{f.get('max_gap_pct', '∞')}%"
            + (f"; נפח בוקר עד {f['max_pm_vol_pct_of_avg']}% מהממוצע" if f.get("max_pm_vol_pct_of_avg") else ""))


def full_cfg(cfg: dict) -> dict:
    c = copy.deepcopy(cfg)
    c["data"]["daily_history_days"] = max(c["data"]["daily_history_days"], 1130)  # 2y test + ~1y warm-up
    c["data"]["library_days"] = max(c["data"]["library_days"], 760)
    c["data"]["yahoo_enabled"] = False        # Yahoo has no history of news / live quotes
    c["data"]["alpaca_per_minute"] = 150
    return c


def day_range(cfg, start: date | None, end: date | None) -> list[date]:
    today = now_ny().date()
    end = end or D.previous_sessions(today, 1)[-1]
    start = start or (end - timedelta(days=int(cfg["backtest"].get("full_years", 2) * 365.25)))
    s = D.sessions(start, end)
    return list(s["date"])


def evaluate_day(ctx: Context, d: date) -> tuple[list[dict], dict]:
    cfg = ctx.cfg
    clock = SimClock(hhmm(d, cfg["schedule"]["scans"][-1]))
    run = MorningRun(ctx, d, status=None, clock=clock, mode="backtest")
    run.model.fit(ctx.lib, d)
    st = stats_as_of(ctx.dfeat, d)
    f = cfg["filters"]
    syms = list(st[(st["avg_vol20"] >= f["min_avg_volume_20d"] * 0.5)
                   & st["prev_close"].between(f["min_price"] * 0.5, f["max_price"] * 1.5)].index)
    col = D.PremarketCollector(ctx.p, d, syms)
    sl = run.scan("x", col, clock.now())
    meta = {"date": d.isoformat(), "shortlist": int(len(sl)), "model_n": run.model.n,
            "model_auc": run.model.auc, "regime": run.regime.get("regime"), "qqq_gap_pct": run.regime.get("qqq_gap_pct")}
    if not len(sl):
        return [], meta
    res = run.analyze(sl, col)
    rows = [dict(p, picked=True) for p in res["picks"]] + [dict(w, picked=False) for w in res["watchlist"]]
    rows = [r for r in rows if r.get("entry") and r.get("stop") and r.get("target")]
    if rows:
        bars = ctx.p.minute_bars([r["symbol"] for r in rows], hhmm(d, "09:30"), run.window_end())
        for r in rows:
            o = simulate_outcome(bars[bars["symbol"] == r["symbol"]], r["entry"], r["stop"], r["target"],
                                 r.get("atr_pct") or 3, entry_until=run.entry_until())
            o.pop("path", None)
            r["outcome"] = o
            r["pnl_usd"] = round(o["r"] * (r.get("est_loss") or 0), 2) if (r["picked"] and o["triggered"]) else 0.0
    out = []
    for r in rows:
        x = {k: r.get(k) for k in KEEP}
        x["date"] = d.isoformat()
        o = r["outcome"]
        x.update(triggered=o["triggered"], result=o["result"], r=o["r"], mfe_r=o.get("mfe_r"),
                 mae_r=o.get("mae_r"), mfe_window_r=o.get("mfe_window_r"), mae_window_r=o.get("mae_window_r"),
                 trigger_time=o.get("trigger_time"), exit_time=o.get("exit_time"), pnl_usd=r["pnl_usd"])
        out.append(x)
    return out, meta


# ================================================================ runner
def run_full(cfg, store, provider, start=None, end=None, budget_min=320, pause_live=True) -> int:
    """Returns 0 when everything is done, 3 when stopped by the time budget (to be continued)."""
    cfg = full_cfg(cfg)
    if hasattr(provider, "cfg"):
        provider.cfg = cfg
        if hasattr(provider, "alpaca_rl"):
            provider.alpaca_rl.per_minute = cfg["data"]["alpaca_per_minute"]
    os.environ.pop("GEMINI_API_KEY", None)  # 10,000+ calls would exceed the free tier; rules only
    t0 = time.monotonic()
    sid = strategy_id(cfg)
    days = day_range(cfg, start, end)
    prog = store.read(f"{PREFIX}/progress.json") or {}
    if prog and prog.get("strategy") != sid:
        # a new trading rule: keep the previous result for comparison and start from scratch
        old_sum = store.read(f"{PREFIX}/summary.json")
        if old_sum and old_sum.get("strategy") != sid:
            store.write({f"{PREFIX}/summary_prev.json": old_sum}, "full backtest: keep previous result")
        prog = {}
    if prog.get("from") and (prog.get("from") != days[0].isoformat() or prog.get("to") != days[-1].isoformat()) \
            and prog.get("state") != "done" and start is None and end is None:
        days = [x for x in day_range(cfg, date.fromisoformat(prog["from"]), date.fromisoformat(prog["to"]))]
    months: dict[str, dict] = {}
    done = set()
    for m in sorted({d.strftime("%Y-%m") for d in days}):
        doc = store.read(f"{PREFIX}/months/{m}.json")
        if doc and doc.get("strategy") == sid:   # results of another rule are recomputed
            months[m] = doc
            done |= {x["date"] for x in doc.get("days", [])}
    todo = [d for d in days if d.isoformat() not in done]
    prog.update({"strategy": sid, "rule": rule_text(cfg), "from": days[0].isoformat(), "to": days[-1].isoformat(), "total_days": len(days),
                 "done_days": len(done), "state": "running", "updated": now_ny().isoformat(timespec="seconds"),
                 "started": prog.get("started") or now_ny().isoformat(timespec="seconds"),
                 "run_url": _run_url(), "message": "מכין נתונים: היסטוריה של 3 שנים וספריית למידה",
                 "warnings": prog.get("warnings", [])[-20:]})
    store.write({f"{PREFIX}/progress.json": prog}, "full backtest: start")
    if todo:
        ctx = Context(cfg, provider, store)
        ctx.cache_tag = "_full"
        prep = MorningRun(ctx, now_ny().date(), status=None, mode="backtest")
        if pause_live:
            _pause_for_live(prog, store)
            ctx.lib_deadline = _next_live_window()       # stop building before the live morning run starts
        prep.prepare()
        if pause_live and ctx.lib_deadline is not None and now_ny() >= ctx.lib_deadline:
            _pause_for_live(prog, store)                 # wait for the live run, then finish the library
            from .learn import update_library
            ctx.lib = update_library(ctx.p, cfg, ctx.daily, ctx.dfeat, now_ny().date(), tag=ctx.cache_tag)
        ctx.lib_deadline = None
        prog["message"] = (f"ספרייה: {len(ctx.lib):,} בקרי פער; מניות: {len(ctx.universe):,}. "
                           f"נותרו {len(todo)} ימים")
        store.write({f"{PREFIX}/progress.json": prog}, "full backtest: prepared")
    dirty, last_flush = set(), time.monotonic()
    for i, d in enumerate(todo):
        if pause_live:
            _pause_for_live(prog, store)
        if (time.monotonic() - t0) / 60 > budget_min:
            _flush(store, months, dirty, prog, state="continuing",
                   msg=f"הופסק בגלל מגבלת הזמן של GitHub; ממשיך אוטומטית ({prog['done_days']}/{len(days)})")
            return 3
        m = d.strftime("%Y-%m")
        doc = months.setdefault(m, {"month": m, "strategy": sid, "days": [], "rows": []})
        try:
            rows, meta = evaluate_day(ctx, d)
        except Exception as e:  # noqa: BLE001 - one bad day must not stop two years
            log.exception("full backtest day %s failed", d)
            rows, meta = [], {"date": d.isoformat(), "error": f"{type(e).__name__}: {e}"}
            prog["warnings"].append(f"{d}: {type(e).__name__}: {e}")
        doc["days"] = [x for x in doc["days"] if x["date"] != d.isoformat()] + [meta]
        doc["rows"] = [x for x in doc["rows"] if x["date"] != d.isoformat()] + rows
        dirty.add(m)
        prog["done_days"] += 1
        prog["current_day"] = d.isoformat()
        el = (time.monotonic() - t0) / 60
        rate = el / (i + 1)
        prog["eta_minutes"] = round(rate * (len(todo) - i - 1))
        prog["message"] = f"יום {d}: {sum(r['picked'] for r in rows)} המלצות מתוך {len(rows)} מועמדים"
        if time.monotonic() - last_flush > 240 or len(dirty) > 1:
            _flush(store, months, dirty, prog)
            dirty, last_flush = set(), time.monotonic()
    _flush(store, months, dirty, prog, state="analyzing", msg="מנתח את כל התוצאות")
    rows = [r for m in sorted(months) for r in months[m].get("rows", [])]
    metas = [x for m in sorted(months) for x in months[m].get("days", [])]
    summary = analyze_results(rows, metas, cfg)
    summary["range"] = {"from": days[0].isoformat(), "to": days[-1].isoformat(), "days": len(days)}
    summary["strategy"], summary["rule"] = sid, rule_text(cfg)
    buf = io.BytesIO()
    with gzip.GzipFile(fileobj=buf, mode="wb") as gz:
        gz.write(pd.DataFrame(rows).to_csv(index=False).encode("utf-8"))
    store.write_bytes(f"{PREFIX}/candidates.csv.gz", buf.getvalue())
    prog.update(state="done", message="הבקטסט המלא הסתיים", updated=now_ny().isoformat(timespec="seconds"),
                eta_minutes=0)
    store.write({f"{PREFIX}/summary.json": summary, f"{PREFIX}/progress.json": prog}, "full backtest: done")
    return 0


def _run_url():
    if os.environ.get("GITHUB_RUN_ID"):
        return f"{os.environ.get('GITHUB_SERVER_URL')}/{os.environ.get('GITHUB_REPOSITORY')}/actions/runs/{os.environ['GITHUB_RUN_ID']}"
    return None


def _flush(store, months, dirty, prog, state=None, msg=None):
    if state:
        prog["state"] = state
    if msg:
        prog["message"] = msg
    prog["updated"] = now_ny().isoformat(timespec="seconds")
    files = {f"{PREFIX}/months/{m}.json": months[m] for m in dirty}
    files[f"{PREFIX}/progress.json"] = prog
    store.write(files, f"full backtest: {prog['done_days']}/{prog['total_days']}")


def _next_live_window():
    """Start of today's protected window (06:55 NY) if it is still ahead, else None."""
    now = now_ny()
    if now.weekday() >= 5 or D.session_info(now.date()) is None:
        return None
    a = hhmm(now.date(), "06:55")
    return a if now < a else None


def _pause_for_live(prog, store):
    now = now_ny()
    if now.weekday() >= 5 or D.session_info(now.date()) is None:
        return
    a, b = hhmm(now.date(), "06:55"), hhmm(now.date(), "09:35")
    if a <= now < b:
        prog.update(state="paused", message="מושהה בזמן ריצת הבוקר החיה (עד 09:35 ניו יורק)")
        store.write({f"{PREFIX}/progress.json": prog}, "full backtest: paused")
        while now_ny() < b:
            time.sleep(30)
        prog["state"] = "running"


# ============================================================== analysis
def _bucket_table(df, col, bins, labels, value="r"):
    out = []
    cut = pd.cut(df[col], bins=bins, labels=labels, right=False)
    for lab, g in df.groupby(cut, observed=False):
        out.append(_stats(g, str(lab)))
    return out


def _stats(g: pd.DataFrame, label) -> dict:
    trig = g[g["triggered"]]
    return {"label": label, "n": int(len(g)), "trigger_rate": _pct(len(trig), len(g)),
            "win_rate": _pct((trig["result"] == "target").sum(), len(trig)),
            "stop_rate": _pct((trig["result"] == "stop").sum(), len(trig)),
            "avg_r_triggered": _r(trig["r"].mean()) if len(trig) else None,
            "expectancy_r": _r(g["r"].mean()) if len(g) else None}


def _pct(a, b):
    return round(float(a) / b * 100, 1) if b else None


def _r(x):
    return None if x is None or x != x else round(float(x), 3)


def analyze_results(rows: list[dict], metas: list[dict], cfg: dict) -> dict:
    if not rows:
        return {"note": "אין תוצאות"}
    df = pd.DataFrame(rows)
    df["date"] = pd.to_datetime(df["date"])
    for c in ["r", "p_target", "p_stop", "p_trigger", "score", "ev_r", "gap_pct", "strength", "pm_vol_pct_avg",
              "last_price", "catalyst_score", "mfe_window_r", "mae_window_r", "pnl_usd", "p_model"]:
        if c in df:
            df[c] = pd.to_numeric(df[c], errors="coerce")
    df["triggered"] = df["triggered"].astype(bool)
    df["picked"] = df["picked"].astype(bool)
    picks = df[df["picked"]]
    trig = picks[picks["triggered"]]
    n_days = len({m["date"] for m in metas})
    days_with = picks["date"].nunique()

    # equity curve and drawdown (picks, real position sizes)
    daily = picks.groupby(picks["date"].dt.date)["pnl_usd"].sum().sort_index()
    eq = daily.cumsum()
    dd = (eq - eq.cummax()).min() if len(eq) else 0
    gross_win = trig.loc[trig["r"] > 0, "r"].sum()
    gross_loss = -trig.loc[trig["r"] < 0, "r"].sum()
    head = {
        "trading_days": n_days, "days_with_picks": int(days_with), "candidates": int(len(df)), "picks": int(len(picks)),
        "triggered": int(len(trig)), "trigger_rate": _pct(len(trig), len(picks)),
        "wins": int((trig["result"] == "target").sum()), "stops": int((trig["result"] == "stop").sum()),
        "timeouts": int((trig["result"] == "timeout").sum()),
        "win_rate": _pct((trig["result"] == "target").sum(), len(trig)),
        "avg_r_triggered": _r(trig["r"].mean()) if len(trig) else None,
        "expectancy_r_per_pick": _r(picks["r"].mean()) if len(picks) else None,
        "profit_factor": _r(gross_win / gross_loss) if gross_loss else None,
        "total_pnl_usd": round(float(picks["pnl_usd"].sum()), 2), "max_drawdown_usd": round(float(dd), 2),
        "best_day_usd": round(float(daily.max()), 2) if len(daily) else None,
        "worst_day_usd": round(float(daily.min()), 2) if len(daily) else None,
        "avg_predicted_p_target": _r(trig["p_target"].mean()) if len(trig) else None,
        "avg_predicted_p_trigger": _r(picks["p_trigger"].mean()) if len(picks) else None,
    }
    all_valid = df[df["entry"].notna()]
    baselines = [
        dict(_stats(picks, "ההמלצות של הסוכן"), key="picks"),
        dict(_stats(all_valid, "כל המועמדים ברשימה הקצרה (בלי בחירה)"), key="all"),
        dict(_stats(all_valid.sort_values("gap_pct", ascending=False).groupby("date").head(1), "הפער הגדול ביותר בכל יום"), key="top_gap"),
    ]
    # selection variants on the same candidates (what would have happened with another rule)
    ok = all_valid[(all_valid["ev_r"] >= cfg["montecarlo"]["min_ev_r"]) & (~all_valid["dilution_flag"].fillna(False).astype(bool))].copy()
    ok["ptrig"] = ok["p_trigger"].fillna(50) / 100
    ok["score_x_trig"] = ok["score"] * ok["ptrig"]
    ok["ev_x_trig"] = ok["ev_r"] * ok["ptrig"]
    k = cfg["budget"]["max_positions"]
    variants = [
        dict(_stats(ok.sort_values("score", ascending=False).groupby("date").head(k), f"עד {k} לפי ציון (הכלל הנוכחי)"), key="score"),
        dict(_stats(ok.sort_values("score_x_trig", ascending=False).groupby("date").head(k), f"עד {k} לפי ציון × הסתברות הפעלה"), key="score_trig"),
        dict(_stats(ok.sort_values("ev_x_trig", ascending=False).groupby("date").head(k), f"עד {k} לפי תוחלת × הסתברות הפעלה"), key="ev_trig"),
        dict(_stats(ok[ok["ptrig"] >= 0.5].sort_values("score", ascending=False).groupby("date").head(k), f"עד {k} לפי ציון, רק אם הסתברות הפעלה ≥ 50%"), key="trig50"),
        dict(_stats(ok.sort_values("score", ascending=False).groupby("date").head(1), "רק המניה המובילה בכל יום"), key="top1"),
    ]
    # calibration: predicted vs actual
    cal = []
    tv = all_valid[all_valid["triggered"]]
    for lo in range(0, 100, 10):
        g = tv[(tv["p_target"] >= lo) & (tv["p_target"] < lo + 10)]
        if len(g) >= 5:
            cal.append({"label": f"{lo}-{lo + 10}%", "n": int(len(g)), "predicted": _r(g["p_target"].mean()),
                        "actual": _pct((g["result"] == "target").sum(), len(g))})
    cal_trig = []
    for lo in range(0, 100, 20):
        g = all_valid[(all_valid["p_trigger"] >= lo) & (all_valid["p_trigger"] < lo + 20)]
        if len(g) >= 5:
            cal_trig.append({"label": f"{lo}-{lo + 20}%", "n": int(len(g)), "predicted": _r(g["p_trigger"].mean()),
                             "actual": _pct(g["triggered"].sum(), len(g))})
    brier = None
    if len(tv):
        brier = _r((((tv["p_target"] / 100) - (tv["result"] == "target").astype(float)) ** 2).mean())
    # does the score rank? quintiles over all candidates
    q = all_valid.dropna(subset=["score"]).copy()
    quint = []
    if len(q) >= 25:
        q["q"] = pd.qcut(q["score"].rank(method="first"), 5, labels=["1 (נמוך)", "2", "3", "4", "5 (גבוה)"])
        quint = [_stats(g, lab) for lab, g in q.groupby("q", observed=False)]
    corr = None
    if len(q) > 30:
        corr = _r(q["score"].corr(q["r"], method="spearman"))
    by = {
        "gap": _bucket_table(all_valid, "gap_pct", [4, 6, 10, 20, 40, 1e9], ["4-6%", "6-10%", "10-20%", "20-40%", "40%+"]),
        "strength": _bucket_table(all_valid, "strength", [0, 4, 6, 8, 11], ["0-4", "4-6", "6-8", "8-10"]),
        "pm_volume": _bucket_table(all_valid, "pm_vol_pct_avg", [0, 10, 25, 50, 100, 1e9], ["<10%", "10-25%", "25-50%", "50-100%", "100%+"]),
        "price": _bucket_table(all_valid, "last_price", [0, 5, 10, 20, 50, 1e9], ["<$5", "$5-10", "$10-20", "$20-50", "$50+"]),
        "catalyst": [_stats(g, lab) for lab, g in all_valid.groupby(all_valid["catalyst_type"].fillna("-"))],
        "regime": [_stats(g, lab) for lab, g in all_valid.groupby(all_valid["regime"].fillna("-"))],
        "weekday": [_stats(g, ["שני", "שלישי", "רביעי", "חמישי", "שישי", "", ""][int(w)])
                    for w, g in all_valid.groupby(all_valid["date"].dt.weekday)],
        "half_year": [_stats(g, str(lab)) for lab, g in all_valid.groupby(all_valid["date"].dt.year.astype(str) + "-H"
                                                                           + ((all_valid["date"].dt.month > 6) + 1).astype(str))],
    }
    # exits: are stops too tight / targets too far?
    stops = tv[tv["result"] == "stop"]
    exits = {
        "stopped_then_reached_2r_pct": _pct((stops["mfe_window_r"] >= 2).sum(), len(stops)),
        "stopped_then_reached_1r_pct": _pct((stops["mfe_window_r"] >= 1).sum(), len(stops)),
        "triggered_reached_1r_pct": _pct((tv["mfe_window_r"] >= 1).sum(), len(tv)),
        "triggered_reached_1_5r_pct": _pct((tv["mfe_window_r"] >= 1.5).sum(), len(tv)),
        "triggered_reached_2r_pct": _pct((tv["mfe_window_r"] >= 2).sum(), len(tv)),
        "triggered_reached_3r_pct": _pct((tv["mfe_window_r"] >= 3).sum(), len(tv)),
        "median_mae_window_r": _r(tv["mae_window_r"].median()) if len(tv) else None,
    }
    monthly = []
    for m, g in picks.groupby(picks["date"].dt.strftime("%Y-%m")):
        t = g[g["triggered"]]
        monthly.append({"month": m, "picks": int(len(g)), "triggered": int(len(t)),
                        "wins": int((t["result"] == "target").sum()), "pnl_usd": round(float(g["pnl_usd"].sum()), 2),
                        "avg_r": _r(t["r"].mean()) if len(t) else None})
    equity = [{"date": str(k), "equity": round(float(v), 2)} for k, v in eq.items()]
    errors = [m for m in metas if m.get("error")]
    return {"generated_at": now_ny().isoformat(timespec="seconds"), "headline": head, "baselines": baselines,
            "variants": variants, "calibration_target": cal, "calibration_trigger": cal_trig, "brier": brier,
            "score_quintiles": quint, "score_r_spearman": corr, "by": by, "exits": exits, "monthly": monthly,
            "equity": equity, "days_failed": len(errors),
            "caveats": ["רשימת המניות היא של היום (הטיית שורדים: מניות שנמחקו לא נבדקו).",
                        "חדשות Yahoo אינן זמינות היסטורית: הקטליזטורים בבקטסט מבוססים רק על דיווחי SEC.",
                        "אימות המחיר ב-09:06 נעשה מנר Alpaca ולא מ-Yahoo.",
                        "התוצאות בדולרים מניחות מילוי במחיר הכניסה (או בפתיחה אם נפתח מעליו) ועמלות לפי cost_pct."]}
