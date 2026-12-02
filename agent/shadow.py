"""Parallel trial ("shadow model"): Gradient Boosting + the current kNN filter.

It never changes the official recommendations. Every morning it records which stocks it WOULD pick, and the
evening journal records what really happened, so after 2-3 months live results show whether it beats the
current rule (in the 2-year walk-forward study: year 1 +0.073R, year 2 +0.293R per pick, but only 82 picks).

Rule (same as in agent/modelstudy.py, "שילוב GB + kNN ≥ 50%"):
  * P(trigger) from the 150 nearest past mornings >= 50%   (the current filter)
  * ensemble score >= the 60th percentile of the reference mornings, where
    ensemble = mean of the percentile ranks of (a) GB expected R and (b) GB regression on R
  * up to 5, best ensemble first
"""
from __future__ import annotations

import logging
from datetime import date

import numpy as np
import pandas as pd

from .modelstudy import HGB_PARAMS, rich_matrix, rule_mask

log = logging.getLogger("agent.shadow")
LABEL = "Gradient Boosting + סינון kNN ≥ 50%"


def day_context(df: pd.DataFrame, cfg: dict) -> dict:
    """How busy the gap market is this morning, measured like the learning library does it."""
    f = cfg["filters"]
    g = df[(df["gap_pct"] >= f["min_gap_pct"]) & (df["pm_volume"] >= f["min_pm_volume"] * 0.5)
           & (df["avg_vol20"] >= f["min_avg_volume_20d"]) & df["last_price"].between(f["min_price"], f["max_price"])]
    g = g.sort_values("gap_pct", ascending=False).head(cfg["data"]["library_max_events_per_day"])
    return {"day_events": int(len(g)), "day_gap_med": float(g["gap_pct"].median()) if len(g) else 0.0}


class ShadowModel:
    def __init__(self, cfg: dict, min_events: int = 1500):
        self.cfg, self.min_events = cfg, min_events
        self.ok = False
        self.n = 0
        self.error = None

    def fit(self, lib: pd.DataFrame, before: date):
        from sklearn.ensemble import HistGradientBoostingClassifier, HistGradientBoostingRegressor
        try:
            if lib is None or lib.empty:
                return self
            lib = lib[lib["date"] < before].copy()
            g = lib.groupby("date")["gap_pct"]
            lib["_day_events"], lib["_day_gap_med"] = g.transform("size"), g.transform("median")
            lib["r0"] = np.where(lib["triggered"], lib["r"].fillna(0), 0.0)
            rule = rule_mask(lib, self.cfg)
            tt = lib[lib["triggered"]]
            if len(lib) < self.min_events or tt["win"].nunique() < 2 or rule.sum() < self.min_events // 8:
                return self
            X = rich_matrix(lib)
            self.c_trig = HistGradientBoostingClassifier(random_state=1, **HGB_PARAMS).fit(X, lib["triggered"].astype(int))
            self.c_win = HistGradientBoostingClassifier(random_state=2, **HGB_PARAMS).fit(X.loc[tt.index], tt["win"].astype(int))
            self.tw = float(tt["r0"][tt["win"]].mean())
            self.tl = float(tt["r0"][~tt["win"]].mean())
            rr = lib[rule]
            self.reg = HistGradientBoostingRegressor(random_state=3, loss="absolute_error", **HGB_PARAMS)
            self.reg.fit(X.loc[rr.index], rr["r0"].clip(-1.5, 4))
            # reference distribution: rule mornings of the last year
            ref = rr[rr["date"] >= sorted(rr["date"].unique())[-min(250, rr["date"].nunique())]]
            ev, rg = self._raw(X.loc[ref.index])
            self.ref_ev, self.ref_rg = np.sort(ev), np.sort(rg)
            self.thr = float(np.quantile(self._ens(ev, rg), 0.6))
            self.n, self.ok = len(lib), True
        except Exception as e:  # noqa: BLE001 - the trial must never break the morning run
            log.warning("shadow model failed: %s", e)
            self.error = f"{type(e).__name__}: {e}"
        return self

    def _raw(self, X):
        pt, pw = self.c_trig.predict_proba(X)[:, 1], self.c_win.predict_proba(X)[:, 1]
        return pt * (pw * self.tw + (1 - pw) * self.tl), self.reg.predict(X)

    def _ens(self, ev, rg):
        return (np.searchsorted(self.ref_ev, ev) / len(self.ref_ev) + np.searchsorted(self.ref_rg, rg) / len(self.ref_rg)) / 2

    def pick(self, df: pd.DataFrame, day: date, dctx: dict, k: int = 5) -> dict:
        """df: the analysed short list (index = symbol, with entry/stop/target/p_trigger)."""
        if not self.ok or df is None or df.empty:
            return {"enabled": False, "label": LABEL, "error": self.error, "picks": []}
        try:
            d = df.copy()
            d["date"] = day
            d["_day_events"], d["_day_gap_med"] = dctx.get("day_events", 0), dctx.get("day_gap_med", 0.0)
            X = rich_matrix(d).fillna(0)
            ev, rg = self._raw(X)
            ens = self._ens(ev, rg)
            d["shadow_ev_r"], d["shadow_reg_r"], d["shadow_score"] = ev, rg, ens
            ok = d[(pd.to_numeric(d["p_trigger"], errors="coerce") >= 50) & (d["shadow_score"] >= self.thr)
                   & d.get("plan_valid", True)]
            ok = ok.sort_values("shadow_score", ascending=False).head(k)
            scores = {s: {"shadow_score": round(float(r["shadow_score"]), 3), "shadow_ev_r": round(float(r["shadow_ev_r"]), 3),
                          "shadow_reg_r": round(float(r["shadow_reg_r"]), 3)} for s, r in d.iterrows()}
            return {"enabled": True, "label": LABEL, "threshold": round(self.thr, 3), "trained_on": self.n,
                    "picks": list(ok.index), "scores": scores}
        except Exception as e:  # noqa: BLE001
            log.warning("shadow pick failed: %s", e)
            return {"enabled": False, "label": LABEL, "error": f"{type(e).__name__}: {e}", "picks": []}
