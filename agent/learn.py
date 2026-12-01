"""Skills 6+9: the learning library and the model.

The library holds every historical "gap morning" of the last ~2 years:
the features exactly as the agent would have seen them at the final scan,
the trade plan the agent would have made, and what really happened
between 09:30 and the end of the trade window. The model and the Monte Carlo
are both fed from it.
"""
from __future__ import annotations

import json
from datetime import date, datetime, time as dtime, timedelta

import numpy as np
import pandas as pd

from . import data as D
from .features import daily_features, enrich, model_matrix, pm_stats, stats_as_of
from .trade import plan_levels, simulate_outcome
from .util import CACHE, NY, hhmm, log

LIB_COLS_DROP = ["pm_last_time"]
LIB_VERSION = "v2"   # bump when the trade rule changes: the library stores outcomes of that rule


def data_cutoff(cfg: dict, d: date) -> datetime:
    final = hhmm(d, cfg["schedule"]["scans"][-1])
    return final - timedelta(minutes=cfg["data"]["sip_delay_minutes"])


def build_day_events(provider, cfg, daily: pd.DataFrame, dfeat: pd.DataFrame, d: date) -> pd.DataFrame:
    """All gap candidates of trading day d, with features at the cutoff and real outcomes."""
    f = cfg["filters"]
    st = stats_as_of(dfeat, d)
    if st.empty:
        return pd.DataFrame()
    # candidates: opened >= 75% of the gap threshold and liquid enough
    cand = st[(st["avg_vol20"] >= f["min_avg_volume_20d"]) & (st["prev_close"].between(f["min_price"], f["max_price"]))]
    if cand.empty:
        return pd.DataFrame()
    # the day's real open, from the cached daily bars
    opens = daily[(daily["date"] == d) & daily["symbol"].isin(set(cand.index))].set_index("symbol")["o"]
    if opens.empty:
        return pd.DataFrame()
    gap_open = (opens / cand["prev_close"].reindex(opens.index) - 1) * 100
    syms = list(gap_open[gap_open >= f["min_gap_pct"] * 0.75].sort_values(ascending=False)
                .head(cfg["data"]["library_max_events_per_day"]).index)
    if not syms:
        return pd.DataFrame()
    start = datetime.combine(d, dtime(4, 0), NY)
    sess = D.session_info(d)
    end = hhmm(d, cfg["schedule"]["window_end"])
    if sess:
        end = min(end, sess["close"])
    entry_until = hhmm(d, cfg["schedule"].get("entry_valid_until", "10:30"))
    mins = provider.minute_bars(syms + D.INDEX_ETFS, start, end)
    if mins.empty:
        return pd.DataFrame()
    cut = data_cutoff(cfg, d)
    pm = pm_stats(mins, d, cut)
    full_st = stats_as_of(dfeat, d, syms + D.INDEX_ETFS)
    ev = enrich(pm, full_st)
    qqq = ev.loc["QQQ", "gap_pct"] if "QQQ" in ev.index else 0.0
    ev = ev.drop(index=[s for s in D.INDEX_ETFS if s in ev.index])
    ev["qqq_gap_pct"] = qqq
    ev = ev[(ev["gap_pct"] >= f["min_gap_pct"]) & (ev["pm_volume"] >= f["min_pm_volume"] * 0.5)]
    rows = []
    rth = mins[mins["t"] >= hhmm(d, "09:30")]
    for sym, r in ev.iterrows():
        pl = plan_levels(r, cfg["plan"])
        if not pl["valid"]:
            continue
        out = simulate_outcome(rth[rth["symbol"] == sym], pl["entry"], pl["stop"], pl["target"], r["atr_pct"],
                               entry_until=entry_until)
        rec = r.drop(labels=[c for c in LIB_COLS_DROP if c in r.index]).to_dict()
        rec.update({"symbol": sym, "date": d, "entry": pl["entry"], "stop": pl["stop"], "target": pl["target"],
                    "triggered": out["triggered"], "result": out["result"], "r": out["r"],
                    "win": out["result"] == "target", "path": out["path"]})
        rows.append(rec)
    return pd.DataFrame(rows)


def update_library(provider, cfg, daily: pd.DataFrame, dfeat: pd.DataFrame, as_of: date, max_new_days: int | None = None,
                   status_cb=None, tag: str = "", deadline=None) -> pd.DataFrame:
    """Incremental: only trading days not processed yet are fetched. `tag` keeps a separate cache."""
    CACHE.mkdir(exist_ok=True)
    f = CACHE / f"library_{provider.name}{tag}_{LIB_VERSION}.parquet"
    fd = CACHE / f"library_days_{provider.name}{tag}_{LIB_VERSION}.json"
    if tag and not f.exists():   # seed the separate cache from the normal one (saves hours of downloads)
        import shutil
        base_f = CACHE / f"library_{provider.name}_{LIB_VERSION}.parquet"
        base_d = CACHE / f"library_days_{provider.name}_{LIB_VERSION}.json"
        if base_f.exists() and base_d.exists():
            shutil.copy(base_f, f)
            shutil.copy(base_d, fd)
    lib = pd.read_parquet(f) if f.exists() else pd.DataFrame()
    if not lib.empty:
        lib["date"] = pd.to_datetime(lib["date"]).dt.date
    done = set(json.loads(fd.read_text())) if fd.exists() else set()
    all_days = D.previous_sessions(as_of, cfg["data"]["library_days"])
    days = [d for d in all_days if d.isoformat() not in done]
    if max_new_days and len(done) >= 0.6 * len(all_days):   # normal day: only the newest days
        days = days[-max_new_days:]
    days = sorted(days, reverse=True)                         # newest first (most useful if time runs out)
    new = []
    from .util import now_ny
    for i, d in enumerate(days):
        if deadline is not None and now_ny() >= deadline:
            log.info("library: stopping at the deadline, %d days left for the next run", len(days) - i)
            break
        try:
            ev = build_day_events(provider, cfg, daily, dfeat, d)
            if not ev.empty:
                new.append(ev)
            done.add(d.isoformat())
        except Exception as e:  # noqa: BLE001
            log.warning("library day %s failed: %s", d, e)
        if status_cb and (i % 10 == 0 or i == len(days) - 1):
            status_cb(f"עובד על {i + 1}/{len(days)} ימים")
    if new:
        lib = pd.concat([lib] + new, ignore_index=True) if not lib.empty else pd.concat(new, ignore_index=True)
        lib = lib.drop_duplicates(["symbol", "date"], keep="last")
        lib.to_parquet(f, index=False)
    fd.write_text(json.dumps(sorted(done)))
    return lib


class Model:
    """Logistic regression: probability that the plan reaches the target before the stop."""

    def __init__(self):
        self.clf = None
        self.n = 0
        self.base_rate = None
        self.auc = None

    def fit(self, lib: pd.DataFrame, before: date):
        from sklearn.linear_model import LogisticRegression
        from sklearn.metrics import roc_auc_score
        from sklearn.pipeline import make_pipeline
        from sklearn.preprocessing import StandardScaler
        if lib is None or lib.empty:
            return self
        tr = lib[(lib["date"] < before) & lib["triggered"]].dropna(subset=["gap_pct", "atr_pct"])
        self.n = len(tr)
        if self.n < 150 or tr["win"].nunique() < 2:
            return self
        X, y = model_matrix(tr).fillna(0), tr["win"].astype(int)
        self.base_rate = float(y.mean())
        cut = int(len(tr) * 0.8)
        order = np.argsort(tr["date"].to_numpy())
        self.clf = make_pipeline(StandardScaler(), LogisticRegression(C=0.5, max_iter=500))
        self.clf.fit(X.iloc[order[:cut]], y.iloc[order[:cut]])
        try:
            self.auc = float(roc_auc_score(y.iloc[order[cut:]], self.clf.predict_proba(X.iloc[order[cut:]])[:, 1]))
        except ValueError:
            self.auc = None
        self.clf.fit(X, y)
        return self

    def predict(self, df: pd.DataFrame) -> pd.Series:
        if self.clf is None:
            return pd.Series(np.nan, index=df.index)
        return pd.Series(self.clf.predict_proba(model_matrix(df).fillna(0))[:, 1], index=df.index)
