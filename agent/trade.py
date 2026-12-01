"""Skills 10 (trade plan), 11 (Monte Carlo), 12 (risk) and the outcome simulator."""
from __future__ import annotations

import math
from datetime import datetime

import numpy as np
import pandas as pd

from .features import MODEL_FEATURES, model_matrix


# ------------------------------------------------------------- skill 10: plan
def plan_levels(row, pcfg: dict) -> dict:
    """Entry = break of the pre-market high; stop = entry - stop_atr_frac x ATR (stop_mode "atr"),
    or the closer of the ATR- and VWAP-based levels (stop_mode "closest", the original rule)."""
    pm_high = float(row["pm_high"])
    entry = max(pm_high * (1 + pcfg["entry_buffer_pct"] / 100), pm_high + 0.01)
    atr = float(row.get("atr14") or 0) or entry * 0.04
    atr_stop = entry - pcfg["stop_atr_frac"] * atr
    vwap_stop = float(row["pm_vwap"]) * (1 - pcfg["stop_vwap_buffer_pct"] / 100)
    if pcfg.get("stop_mode", "closest") == "atr":
        stop, basis = atr_stop, "ATR"
    else:  # old rule: the closer of the ATR- and VWAP-based levels
        cands = [(x, b) for x, b in [(atr_stop, "ATR"), (vwap_stop, "VWAP")] if x < entry]
        stop, basis = max(cands) if cands else (atr_stop, "ATR")
    min_r = entry * pcfg["min_risk_pct"] / 100
    if entry - stop < min_r:
        stop, basis = entry - min_r, basis + "+min"
    r = entry - stop
    risk_pct = r / entry * 100
    t1 = entry + pcfg["target_r"] * r
    t2 = entry + pcfg["target2_r"] * r
    prev_high = row.get("prev_high")
    room = (float(prev_high) - entry) / r if prev_high and float(prev_high) > entry else None
    tick = 0.0001 if entry < 1 else 0.01
    rnd = lambda x: round(round(x / tick) * tick, 4)  # noqa: E731
    return {
        "entry": rnd(entry), "stop": rnd(stop), "target": rnd(t1), "target2": rnd(t2),
        "risk_per_share": round(r, 4), "risk_pct": round(risk_pct, 2), "stop_basis": basis,
        "room_to_prev_high_r": round(room, 2) if room is not None else None,
        "valid": risk_pct <= pcfg["max_risk_pct"],
    }


# ------------------------------------------------------- outcome (real bars)
def simulate_outcome(bars: pd.DataFrame, entry: float, stop: float, target: float,
                     atr_pct: float, entry_until=None) -> dict:
    """Walk real 1-minute bars (09:30 → window end). Same-bar stop+target counts as a stop.
    entry_until: datetime after which the buy-stop is cancelled (None = whole window)."""
    res = {"triggered": False, "result": "no_trigger", "fill": None, "exit": None, "r": 0.0,
           "trigger_time": None, "mfe_r": None, "mae_r": None, "path": []}
    if bars is None or bars.empty:
        res["result"] = "no_data"
        return res
    bars = bars.sort_values("t").reset_index(drop=True)
    o, h, l, c = (bars[k].to_numpy(float) for k in ("o", "h", "l", "c"))
    lim = len(h) if entry_until is None else int((bars["t"] < entry_until).sum())
    idx = np.nonzero(h[:lim] >= entry)[0]
    if len(idx) == 0:
        return res
    i = int(idx[0])
    fill = max(entry, o[i])
    r = entry - stop
    res.update(triggered=True, fill=round(fill, 4), trigger_time=bars["t"].iloc[i].isoformat())
    exit_px, result, jx = c[-1], "timeout", len(c) - 1
    for j in range(i, len(c)):
        if l[j] <= stop:
            exit_px, result, jx = (min(stop, o[j]) if j > i else stop), "stop", j
            break
        if h[j] >= target:
            exit_px, result, jx = target, "target", j
            break
    # MFE/MAE until the exit (what the trade saw) and over the whole window (what was possible)
    res.update(result=result, exit=round(float(exit_px), 4), exit_time=bars["t"].iloc[jx].isoformat(),
               r=round(float((exit_px - fill) / r), 3),
               mfe_r=round(float((h[i:jx + 1].max() - fill) / r), 3),
               mae_r=round(float((l[i:jx + 1].min() - fill) / r), 3),
               mfe_window_r=round(float((h[i:].max() - fill) / r), 3),
               mae_window_r=round(float((l[i:].min() - fill) / r), 3))
    closes = np.concatenate([[fill], c[i:]])
    lr = np.diff(np.log(closes))
    a = max(atr_pct, 0.1) / 100
    res["path"] = (lr / a).round(5).tolist()
    return res


# -------------------------------------------------------- skill 11: Monte Carlo
def neighbors(lib: pd.DataFrame, row_x: pd.Series, k: int) -> pd.DataFrame:
    X = model_matrix(lib)
    mu, sd = X.mean(), X.std().replace(0, 1)
    z = (X - mu) / sd
    q = (row_x[MODEL_FEATURES] - mu) / sd
    w = pd.Series(1.0, index=MODEL_FEATURES)
    w[["gap_pct", "log_dollar_vol", "atr_pct", "strength"]] = 2.0
    dist = (((z - q) ** 2) * w).sum(axis=1)
    return lib.loc[dist.nsmallest(k).index]


def monte_carlo(entry, stop, target, atr_pct, pool_paths, steps=90, n_paths=10000, block=5,
                cost_pct=0.1, seed=7) -> dict:
    if not (entry > 0 and 0 < stop < entry < target):   # e.g. stop below zero on a tiny, very volatile stock
        return {"p_target": 0.0, "p_stop": 100.0, "p_timeout": 0.0, "ev_r": -1.0, "p5_r": -1.0, "p95_r": -1.0,
                "mc_source": "invalid"}
    rng = np.random.default_rng(seed)
    a = max(atr_pct, 0.1) / 100
    pool = [np.asarray(p, float) for p in pool_paths if len(p) >= block]
    if pool:
        flat = np.concatenate(pool) * a
        source = "bootstrap"
    else:
        sig = a / math.sqrt(390) * 1.6
        flat = rng.normal(0, sig, 20000)
        source = "gaussian"
    n_blocks = math.ceil(steps / block)
    starts = rng.integers(0, max(1, len(flat) - block), size=(n_paths, n_blocks))
    idx = (starts[..., None] + np.arange(block)).reshape(n_paths, -1)[:, :steps]
    paths = np.cumsum(flat[idx], axis=1)
    lt, ls = math.log(target / entry), math.log(stop / entry)
    hit_t, hit_s = paths >= lt, paths <= ls
    ft = np.where(hit_t.any(1), hit_t.argmax(1), steps)
    fs = np.where(hit_s.any(1), hit_s.argmax(1), steps)
    win, loss = ft < fs, fs <= ft
    loss &= fs < steps
    R = entry - stop
    end_px = entry * np.exp(paths[:, -1])
    pnl_r = np.where(win, (target - entry) / R, np.where(loss, -1.0, (end_px - entry) / R))
    pnl_r = pnl_r - (entry * cost_pct / 100) / R
    return {"p_target": round(float(win.mean()) * 100, 1), "p_stop": round(float(loss.mean()) * 100, 1),
            "p_timeout": round(float((~(win | loss)).mean()) * 100, 1),
            "ev_r": round(float(pnl_r.mean()), 3), "p5_r": round(float(np.percentile(pnl_r, 5)), 2),
            "p95_r": round(float(np.percentile(pnl_r, 95)), 2), "mc_source": source}


# ------------------------------------------------------------ skill 12: risk
def size_positions(picks: list[dict], bcfg: dict) -> list[dict]:
    total = float(bcfg["total_usd"])
    risk_usd = total * bcfg["risk_per_trade_pct"] / 100
    max_pos = total * bcfg["max_position_pct"] / 100
    risk_cap = risk_usd * bcfg["daily_max_loss_r"]
    left, risk_left, out = total, risk_cap, []
    for p in picks:
        if len(out) >= bcfg["max_positions"]:
            p["skip_reason"] = "max_positions"
            continue
        r = p["entry"] - p["stop"]
        liq = int((p.get("avg_vol20") or 0) * 0.005) or 10 ** 9
        sh = int(min(risk_usd / r, max_pos / p["entry"], left / p["entry"], liq))
        if sh < 1 or sh * r > risk_left + 1e-9:
            p["skip_reason"] = "budget"
            continue
        p.update(shares=sh, position_cost=round(sh * p["entry"], 2),
                 est_loss=round(sh * r, 2), risk_usd=round(sh * r, 2),
                 profit_per_share=round(p["target"] - p["entry"], 4),
                 profit_at_target=round(sh * (p["target"] - p["entry"]), 2),
                 pct_of_budget=round(sh * p["entry"] / total * 100, 1))
        left -= p["position_cost"]
        risk_left -= p["est_loss"]
        out.append(p)
    return out
