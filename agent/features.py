"""Calculations shared by the live run, the learning library and the back-test.

Using exactly the same code everywhere is what keeps the back-test honest.
"""
from __future__ import annotations

from datetime import date, datetime, time as dtime

import numpy as np
import pandas as pd

from .util import NY

RTH_OPEN = dtime(9, 30)


# ------------------------------------------------------------ daily (skill 6)
def daily_features(daily: pd.DataFrame, gap_thr_pct: float) -> pd.DataFrame:
    """Per symbol and date, stats known at that day's close (use them for the NEXT day)."""
    if daily.empty:
        return daily
    d = daily.sort_values(["symbol", "date"]).copy()
    g = d.groupby("symbol", sort=False)
    pc = g["c"].shift(1)
    tr = np.maximum(d["h"] - d["l"], np.maximum((d["h"] - pc).abs(), (d["l"] - pc).abs()))
    d["tr"] = tr
    roll = lambda col, n, fn="mean", mp=None: getattr(  # noqa: E731
        d.groupby("symbol", sort=False)[col].rolling(n, min_periods=mp or max(2, n // 2)), fn)().reset_index(level=0, drop=True)
    d["atr14"] = roll("tr", 14)
    d["avg_vol20"] = roll("v", 20)
    d["ma20"] = roll("c", 20)
    d["ma50"] = roll("c", 50)
    d["ma200"] = roll("c", 200, mp=100)
    d["high52w"] = roll("h", 252, "max", mp=20)
    d["ret_5d_pct"] = (d["c"] / g["c"].shift(5) - 1) * 100
    gap = d["o"] / pc - 1
    is_gap = (gap * 100 >= gap_thr_pct).astype(float)
    d["_g"] = is_gap
    d["_cont"] = is_gap * (d["c"] > d["o"])
    d["_fill"] = is_gap * (d["l"] <= pc)
    d["_o2h"] = is_gap * (d["h"] / d["o"] - 1) * 100
    d["_o2l"] = is_gap * (d["l"] / d["o"] - 1) * 100
    for c in ["_g", "_cont", "_fill", "_o2h", "_o2l"]:
        d[c + "s"] = roll(c, 504, "sum", mp=1)
    n = d["_gs"].replace(0, np.nan)
    d["n_gaps_2y"] = d["_gs"]
    d["gap_cont_rate"] = d["_conts"] / n * 100
    d["gap_fill_rate"] = d["_fills"] / n * 100
    d["avg_open_to_high_pct"] = d["_o2hs"] / n
    d["avg_open_to_low_pct"] = d["_o2ls"] / n
    keep = ["symbol", "date", "c", "h", "l", "atr14", "avg_vol20", "ma20", "ma50", "ma200", "high52w",
            "ret_5d_pct", "n_gaps_2y", "gap_cont_rate", "gap_fill_rate", "avg_open_to_high_pct",
            "avg_open_to_low_pct"]
    return d[keep].rename(columns={"c": "prev_close", "h": "prev_high", "l": "prev_low"}).reset_index(drop=True)


def stats_as_of(dfeat: pd.DataFrame, as_of: date, symbols=None) -> pd.DataFrame:
    """Last known daily stats strictly before `as_of`, one row per symbol."""
    m = dfeat["date"] < as_of
    if symbols is not None:
        m &= dfeat["symbol"].isin(set(symbols))
    s = dfeat[m].sort_values("date").groupby("symbol").tail(1).set_index("symbol")
    s["atr_pct"] = s["atr14"] / s["prev_close"] * 100
    s["dist_52w_high_pct"] = (s["high52w"] / s["prev_close"] - 1) * 100
    return s


# ------------------------------------------------------ pre-market (3, 4, 7)
def pm_stats(minutes: pd.DataFrame, day: date, cutoff: datetime) -> pd.DataFrame:
    """Pre-market statistics per symbol from 1-minute bars between 04:00 and cutoff."""
    cols = ["last_price", "pm_volume", "pm_vwap", "pm_high", "pm_low", "pm_dollar_vol", "pm_bars",
            "higher_lows", "vol_trend", "mins_since_pm_high", "pm_last_time"]
    if minutes is None or minutes.empty:
        return pd.DataFrame(columns=cols)
    start = datetime.combine(day, dtime(4, 0), NY)
    end = min(cutoff, datetime.combine(day, RTH_OPEN, NY))
    m = minutes[(minutes["t"] >= start) & (minutes["t"] < end)]
    if m.empty:
        return pd.DataFrame(columns=cols)
    m = m.sort_values(["symbol", "t"]).reset_index(drop=True)  # unique row labels (data may come from several fetches)
    g = m.groupby("symbol", sort=False)
    out = pd.DataFrame({
        "last_price": g["c"].last(),
        "pm_volume": g["v"].sum(),
        "pm_high": g["h"].max(),
        "pm_low": g["l"].min(),
        "pm_bars": g.size(),
        "pm_last_time": g["t"].last(),
    })
    pv = (m["vw"] * m["v"]).groupby(m["symbol"]).sum()
    out["pm_vwap"] = (pv / out["pm_volume"].replace(0, np.nan)).fillna(out["last_price"])
    out["pm_dollar_vol"] = pv
    last30 = m[m["t"] >= end - pd.Timedelta(minutes=30)]
    prev30 = m[(m["t"] < end - pd.Timedelta(minutes=30)) & (m["t"] >= end - pd.Timedelta(minutes=60))]
    # align on the same symbol list first: in real data many stocks trade in only one of the windows
    idx = out.index
    lo1 = last30.groupby("symbol")["l"].min().reindex(idx)
    lo0 = prev30.groupby("symbol")["l"].min().reindex(idx)
    v1 = last30.groupby("symbol")["v"].sum().reindex(idx)
    v0 = prev30.groupby("symbol")["v"].sum().reindex(idx)
    out["higher_lows"] = (lo1.to_numpy() > lo0.to_numpy()) & lo1.notna().to_numpy() & lo0.notna().to_numpy()
    out["vol_trend"] = (v1 / v0.replace(0, np.nan)).to_numpy()
    hi_t = m.loc[m.groupby("symbol")["h"].idxmax(), ["symbol", "t"]].set_index("symbol")["t"].reindex(idx)
    out["mins_since_pm_high"] = ((end - hi_t).dt.total_seconds() / 60).to_numpy()
    return out


def enrich(pm: pd.DataFrame, daily_stats: pd.DataFrame) -> pd.DataFrame:
    """Join pre-market stats with daily stats and compute gap/RVOL/structure fields."""
    df = pm.join(daily_stats, how="inner")
    df["gap_pct"] = (df["last_price"] / df["prev_close"] - 1) * 100
    df["pm_vol_pct_avg"] = df["pm_volume"] / df["avg_vol20"].replace(0, np.nan) * 100
    df["above_vwap"] = df["last_price"] > df["pm_vwap"]
    df["dist_from_pm_high_pct"] = (df["pm_high"] / df["last_price"] - 1) * 100
    df["above_ma20"] = df["prev_close"] > df["ma20"]
    df["above_ma50"] = df["prev_close"] > df["ma50"]
    df["above_ma200"] = df["prev_close"] > df["ma200"]
    # structure strength 0-10 (skill 7)
    s = (3.0 * df["above_vwap"].astype(float)
         + 2.0 * df["higher_lows"].astype(float)
         + 2.0 * (df["dist_from_pm_high_pct"] < 2).astype(float)
         + 1.5 * (df["vol_trend"].fillna(0) >= 1).astype(float)
         + 1.5 * (df["mins_since_pm_high"].fillna(999) <= 45).astype(float))
    df["strength"] = s.round(1)
    return df


MODEL_FEATURES = ["gap_pct", "log_dollar_vol", "log_pm_vol_pct", "dist_from_pm_high_pct", "above_vwap",
                  "higher_lows", "vol_trend_c", "atr_pct", "log_price", "qqq_gap_pct", "ret_5d_pct",
                  "dist_52w_high_pct_c", "gap_cont_rate_c", "strength"]


def model_matrix(df: pd.DataFrame) -> pd.DataFrame:
    x = pd.DataFrame(index=df.index)
    x["gap_pct"] = df["gap_pct"].clip(-50, 150)
    x["log_dollar_vol"] = np.log10(df["pm_dollar_vol"].clip(lower=1))
    x["log_pm_vol_pct"] = np.log10(df["pm_vol_pct_avg"].clip(lower=0.01))
    x["dist_from_pm_high_pct"] = df["dist_from_pm_high_pct"].clip(0, 50)
    x["above_vwap"] = df["above_vwap"].astype(float)
    x["higher_lows"] = df["higher_lows"].astype(float)
    x["vol_trend_c"] = df["vol_trend"].fillna(1).clip(0, 10)
    x["atr_pct"] = df["atr_pct"].clip(0, 50)
    x["log_price"] = np.log10(df["last_price"].clip(lower=0.01))
    x["qqq_gap_pct"] = df.get("qqq_gap_pct", pd.Series(0.0, index=df.index)).fillna(0).clip(-10, 10)
    x["ret_5d_pct"] = df["ret_5d_pct"].fillna(0).clip(-80, 300)
    x["dist_52w_high_pct_c"] = df["dist_52w_high_pct"].fillna(50).clip(0, 500)
    x["gap_cont_rate_c"] = df["gap_cont_rate"].fillna(50)
    x["strength"] = df["strength"]
    return x[MODEL_FEATURES].astype(float)
