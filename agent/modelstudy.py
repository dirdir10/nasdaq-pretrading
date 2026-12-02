"""Model study: can a better prediction model raise the profit of the current trade rule?

Uses the learning library (every gap morning with the rule's real outcome). Walk-forward: for every month
of the last two years a model is trained only on earlier mornings and predicts that month. Nothing a
model sees comes from the future.

Compared:
  * kNN (today's agent): share of the 150 most similar past mornings that triggered / won
  * logistic regression (today's model)
  * gradient boosting (HistGradientBoosting) with extra features: two classifiers (trigger, win|trigger)
    and a regressor on R, combined into an expected R per pick
Selection rules are compared on year 1 and year 2 separately; thresholds are fixed on year 1 only.
Results: backtest_full/model_study.json (shown in the dashboard tab "מודל חיזוי").
"""
from __future__ import annotations

import glob
import json
import logging
import os
from datetime import date

import numpy as np
import pandas as pd

from .features import MODEL_FEATURES, model_matrix

log = logging.getLogger("agent.modelstudy")
PREFIX = "backtest_full"
EXTRA = ["risk_pct", "entry_gap_pct", "day_events", "day_gap_med", "weekday", "log_avg_vol"]
HGB_PARAMS = dict(max_depth=3, learning_rate=0.05, max_iter=250, min_samples_leaf=60, l2_regularization=1.0)


def find_library() -> pd.DataFrame:
    files = sorted(glob.glob("cache/library_*_v2.parquet"), key=os.path.getsize, reverse=True)
    if not files:
        raise SystemExit("no learning library in cache/")
    log.info("library: %s", files[0])
    lib = pd.read_parquet(files[0])
    lib["date"] = pd.to_datetime(lib["date"]).dt.date
    return lib


def rich_matrix(df: pd.DataFrame) -> pd.DataFrame:
    """Today's model features plus a few more that are known at the cutoff."""
    x = model_matrix(df).fillna(0)
    x["risk_pct"] = ((df["entry"] - df["stop"]) / df["entry"] * 100).clip(0, 20)
    x["entry_gap_pct"] = ((df["entry"] / df["last_price"] - 1) * 100).clip(-5, 20)
    x["day_events"] = df["_day_events"]
    x["day_gap_med"] = df["_day_gap_med"]
    x["weekday"] = pd.to_datetime(df["date"]).dt.dayofweek
    x["log_avg_vol"] = np.log10(df.get("avg_vol20", pd.Series(1e5, index=df.index)).fillna(1e5).clip(lower=1))
    return x.astype(float)


def rule_mask(lib: pd.DataFrame, cfg: dict) -> pd.Series:
    f = cfg["filters"]
    m = lib["gap_pct"].between(f["min_gap_pct"], f.get("max_gap_pct", 1e9))
    m &= lib["pm_volume"] >= f["min_pm_volume"]
    m &= lib["pm_dollar_vol"] >= f["min_pm_dollar_volume"]
    m &= lib["pm_vol_pct_avg"].between(f["min_pm_vol_pct_of_avg"], f.get("max_pm_vol_pct_of_avg", 1e9))
    m &= lib["last_price"].between(f["min_price"], f["max_price"])
    return m


def knn_probs(train: pd.DataFrame, test: pd.DataFrame, k: int = 150):
    """Same distance as trade.neighbors(), vectorised."""
    Xtr, Xte = model_matrix(train).fillna(0), model_matrix(test).fillna(0)
    mu, sd = Xtr.mean(), Xtr.std().replace(0, 1)
    w = pd.Series(1.0, index=MODEL_FEATURES)
    w[["gap_pct", "log_dollar_vol", "atr_pct", "strength"]] = 2.0
    A = ((Xtr - mu) / sd * np.sqrt(w)).to_numpy()
    B = ((Xte - mu) / sd * np.sqrt(w)).to_numpy()
    trig = train["triggered"].to_numpy(bool)
    win = train["win"].to_numpy(bool)
    pt, pw = [], []
    for i in range(0, len(B), 32):
        d = ((B[i:i + 32, None, :] - A[None, :, :]) ** 2).sum(-1)
        idx = np.argpartition(d, min(k, d.shape[1] - 1), axis=1)[:, :k]
        t = trig[idx]
        pt.append(t.mean(1))
        pw.append(np.where(t.sum(1) > 0, (win[idx] & t).sum(1) / np.maximum(t.sum(1), 1), np.nan))
    return np.concatenate(pt), np.concatenate(pw)


def walk_forward(lib: pd.DataFrame, rule: pd.Series, start: date, min_train: int = 1500) -> pd.DataFrame:
    from sklearn.ensemble import HistGradientBoostingClassifier, HistGradientBoostingRegressor
    from sklearn.linear_model import LogisticRegression
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import StandardScaler

    lib = lib.copy()
    lib["r0"] = np.where(lib["triggered"], lib["r"].fillna(0), 0.0)
    lib["_rule"] = rule
    lib["_month"] = pd.to_datetime(lib["date"]).dt.to_period("M")
    Xall = rich_matrix(lib)
    out = []
    for m in sorted(lib.loc[lib["date"] >= start, "_month"].unique()):
        first = m.start_time.date()
        tr = lib[lib["date"] < first]
        te = lib[(lib["_month"] == m) & lib["_rule"]]
        if te.empty or len(tr) < min_train:
            continue
        trr = tr[tr["_rule"]]                       # rule-only mornings for the R regressor
        tt = tr[tr["triggered"]]
        res = te[["date", "symbol", "triggered", "win", "r0", "gap_pct", "strength"]].copy()
        res["knn_trig"], res["knn_win"] = knn_probs(tr, te)
        # today's logistic regression (win | triggered)
        lr = make_pipeline(StandardScaler(), LogisticRegression(C=0.5, max_iter=500))
        lr.fit(model_matrix(tt).fillna(0), tt["win"].astype(int))
        res["lr_win"] = lr.predict_proba(model_matrix(te).fillna(0))[:, 1]
        # gradient boosting: trigger, win | trigger, and R directly
        c1 = HistGradientBoostingClassifier(random_state=1, **HGB_PARAMS).fit(Xall.loc[tr.index], tr["triggered"].astype(int))
        c2 = HistGradientBoostingClassifier(random_state=2, **HGB_PARAMS).fit(Xall.loc[tt.index], tt["win"].astype(int))
        res["gb_trig"] = c1.predict_proba(Xall.loc[te.index])[:, 1]
        res["gb_win"] = c2.predict_proba(Xall.loc[te.index])[:, 1]
        # expected R if triggered: win -> +target_r, else average loss/timeout learned from history
        tw = tt["r0"][tt["win"]].mean() if tt["win"].any() else 3.0
        tl = tt["r0"][~tt["win"]].mean() if (~tt["win"]).any() else -1.0
        res["gb_ev"] = res["gb_trig"] * (res["gb_win"] * tw + (1 - res["gb_win"]) * tl)
        reg = HistGradientBoostingRegressor(random_state=3, loss="absolute_error", **HGB_PARAMS)
        reg.fit(Xall.loc[trr.index], trr["r0"].clip(-1.5, 4))
        res["gb_reg"] = reg.predict(Xall.loc[te.index])
        res["ens_ev"] = (res["gb_ev"].rank(pct=True) + res["gb_reg"].rank(pct=True)) / 2  # rank blend
        out.append(res)
        log.info("month %s: train %d, test %d", m, len(tr), len(te))
    return pd.concat(out, ignore_index=True)


def _auc(y, p):
    from sklearn.metrics import roc_auc_score
    ok = ~pd.isna(p)
    try:
        return round(float(roc_auc_score(np.asarray(y)[ok], np.asarray(p)[ok])), 3)
    except ValueError:
        return None


def _sel_stats(d: pd.DataFrame):
    if d.empty:
        return 0, None, None, None, None
    t = d[d["triggered"]]
    gains, losses = t["r0"][t["r0"] > 0].sum(), -t["r0"][t["r0"] < 0].sum()
    return (len(d), round(float(d["r0"].mean()), 3), round(len(t) / len(d) * 100, 1),
            round(float(t["win"].mean()) * 100, 1) if len(t) else None,
            round(float(gains / losses), 2) if losses > 0 else None)


def analyze(res: pd.DataFrame, split: date, k: int = 5) -> dict:
    res = res.copy()
    res["year"] = np.where(res["date"] < split, 1, 2)
    y1 = res[res["year"] == 1]

    def topk(d, col, thr=None, asc=False):
        d = d if thr is None else d[d[col] >= thr]
        return d.sort_values(col, ascending=asc).groupby("date").head(k)

    # thresholds chosen on year 1 only: the cut that keeps the best ~40% of year-1 mornings
    thr = {c: float(y1[c].quantile(0.6)) for c in ("gb_ev", "gb_reg", "ens_ev")}
    rules = [
        ("כל המועמדים של הכלל (בלי מודל)", lambda d: d),
        ("היום: kNN – סיכוי הפעלה ≥ 50%, עד 5 לפי עוצמה", lambda d: topk(d[d["knn_trig"] >= 0.5], "strength")),
        ("רגרסיה לוגיסטית (המודל הנוכחי) – 5 הגבוהים", lambda d: topk(d, "lr_win")),
        ("Gradient Boosting – תוחלת R, 5 הגבוהים", lambda d: topk(d, "gb_ev")),
        ("Gradient Boosting – תוחלת R, רק מעל סף שנה 1", lambda d: topk(d, "gb_ev", thr["gb_ev"])),
        ("Gradient Boosting – רגרסיה על R, רק מעל סף שנה 1", lambda d: topk(d, "gb_reg", thr["gb_reg"])),
        ("שילוב שני מודלי GB, רק מעל סף שנה 1", lambda d: topk(d, "ens_ev", thr["ens_ev"])),
        ("שילוב GB + kNN ≥ 50%", lambda d: topk(d[(d["knn_trig"] >= 0.5) & (d["ens_ev"] >= thr["ens_ev"])], "ens_ev")),
    ]
    sel = []
    for i, (label, fn) in enumerate(rules):
        row = {"key": f"r{i}", "label": label}
        for yr in (1, 2):
            n, e, tr_, w, pf = _sel_stats(fn(res[res["year"] == yr]))
            row.update({f"n_y{yr}": n, f"exp_y{yr}": e, f"trig_y{yr}": tr_, f"win_y{yr}": w, f"pf_y{yr}": pf})
        sel.append(row)
    # quality of each probability (year 2 = out of sample for every choice made here)
    y2 = res[res["year"] == 2]
    t2 = y2[y2["triggered"]]
    from scipy.stats import spearmanr

    def sp(c):
        v = spearmanr(y2[c], y2["r0"], nan_policy="omit").statistic
        return None if pd.isna(v) else round(float(v), 3)

    models = [
        {"label": "kNN (היום)", "auc_trigger": _auc(y2["triggered"], y2["knn_trig"]), "auc_win": _auc(t2["win"], t2["knn_win"]),
         "spearman_r": sp("knn_trig"), "brier_win": round(float(((t2["knn_win"].fillna(t2["win"].mean()) - t2["win"]) ** 2).mean()), 3)},
        {"label": "רגרסיה לוגיסטית (היום)", "auc_trigger": None, "auc_win": _auc(t2["win"], t2["lr_win"]),
         "spearman_r": sp("lr_win"), "brier_win": round(float(((t2["lr_win"] - t2["win"]) ** 2).mean()), 3)},
        {"label": "Gradient Boosting", "auc_trigger": _auc(y2["triggered"], y2["gb_trig"]), "auc_win": _auc(t2["win"], t2["gb_win"]),
         "spearman_r": sp("gb_ev"), "brier_win": round(float(((t2["gb_win"] - t2["win"]) ** 2).mean()), 3)},
        {"label": "Gradient Boosting – רגרסיה על R", "auc_trigger": None, "auc_win": None, "spearman_r": sp("gb_reg"), "brier_win": None},
    ]
    cal = []
    for lo in range(0, 60, 10):
        b = t2[(t2["gb_win"] * 100 >= lo) & (t2["gb_win"] * 100 < lo + 10)]
        if len(b) >= 10:
            cal.append({"label": f"{lo}-{lo + 10}%", "n": len(b), "predicted": round(float(b["gb_win"].mean()) * 100, 1),
                        "actual": round(float(b["win"].mean()) * 100, 1)})
    best = max(sel[1:], key=lambda r: (min(r["exp_y1"] or -9, r["exp_y2"] or -9)))
    cur = sel[1]
    verdict = (f"הכלל הטוב ביותר בשתי השנים: \"{best['label']}\" – תוחלת {best['exp_y1']:+.3f}R בשנה 1 ו-{best['exp_y2']:+.3f}R בשנה 2, "
               f"לעומת השיטה של היום: {cur['exp_y1']:+.3f}R ו-{cur['exp_y2']:+.3f}R.")
    return {"selection": sel, "models": models, "calibration": cal, "thresholds": thr, "best_key": best["key"],
            "best_label": best["label"], "verdict": verdict}


def importance(lib: pd.DataFrame, rule: pd.Series) -> list:
    """Permutation importance of the R regressor, trained on every rule morning."""
    from sklearn.ensemble import HistGradientBoostingRegressor
    from sklearn.inspection import permutation_importance
    d = lib[rule].copy()
    d["r0"] = np.where(d["triggered"], d["r"].fillna(0), 0.0)
    X = rich_matrix(d)
    m = HistGradientBoostingRegressor(random_state=3, loss="absolute_error", **HGB_PARAMS).fit(X, d["r0"].clip(-1.5, 4))
    pi = permutation_importance(m, X, d["r0"].clip(-1.5, 4), n_repeats=5, random_state=0)
    names = {"gap_pct": "פער %", "log_dollar_vol": "מחזור דולרי בבוקר", "log_pm_vol_pct": "נפח בוקר מול ממוצע",
             "dist_from_pm_high_pct": "מרחק משיא הבוקר", "above_vwap": "מעל VWAP", "higher_lows": "שפלים עולים",
             "vol_trend_c": "מגמת נפח", "atr_pct": "תנודתיות ATR", "log_price": "מחיר", "qqq_gap_pct": "פער QQQ",
             "ret_5d_pct": "תשואת 5 ימים", "dist_52w_high_pct_c": "מרחק משיא 52 שבועות", "gap_cont_rate_c": "היסטוריית המשכיות פערים",
             "strength": "עוצמה", "risk_pct": "מרחק סטופ %", "entry_gap_pct": "מרחק כניסה מהמחיר",
             "day_events": "מספר מניות בפער באותו בוקר", "day_gap_med": "פער חציוני באותו בוקר", "weekday": "יום בשבוע",
             "log_avg_vol": "נפח ממוצע 20 יום"}
    imp = sorted(zip(X.columns, pi.importances_mean), key=lambda t: -t[1])
    return [{"feature": names.get(c, c), "importance": round(float(v), 4)} for c, v in imp]


def run_study(cfg: dict, store) -> int:
    from .fullbt import day_range
    lib = find_library()
    g = lib.groupby("date")["gap_pct"]                  # how busy the gap market is that morning
    lib["_day_events"], lib["_day_gap_med"] = g.transform("size"), g.transform("median")
    rule = rule_mask(lib, cfg)
    days = day_range(cfg, None, None)
    min_train = 1500
    if lib["date"].min() > days[0]:        # short library (demo): test on what is there
        days = sorted(d for d in lib["date"].unique() if d >= sorted(lib["date"].unique())[len(lib["date"].unique()) // 3])
        min_train = 100
    start, split = days[0], days[len(days) // 2]
    store.write({f"{PREFIX}/model_study_status.json": {"state": "running", "events": len(lib), "rule_events": int(rule.sum())}},
                "model study: start")
    res = walk_forward(lib, rule, start, min_train)
    out = analyze(res, split)
    out.update({"importance": importance(lib, rule), "events": int(len(lib)), "rule_events": int(rule.sum()),
                "tested": int(len(res)), "y1": f"{start} – {split}", "y2": f"{split} – {days[-1]}",
                "method": ("לכל חודש בשנתיים האחרונות כל מודל אומן רק על בקרי פער שקדמו לו, ואז חזה את החודש. "
                           f"ספי הבחירה נקבעו לפי שנה 1 בלבד, כך ששנה 2 היא בדיקה נקייה. "
                           f"נבדקו {int(len(res)):,} בקרים שעומדים בכלל, מתוך {int(len(lib)):,} בקרי פער בספרייה. "
                           "מניה שלא הופעלה = 0R.")})
    rows = res.copy()
    rows["date"] = rows["date"].astype(str)
    store.write({f"{PREFIX}/model_study.json": out, f"{PREFIX}/model_study_status.json": {"state": "done"}},
                "model study: results")
    store.write_bytes(f"{PREFIX}/model_study_rows.csv.gz", _gz(rows))
    log.info(json.dumps(out["selection"], ensure_ascii=False))
    return 0


def _gz(df: pd.DataFrame) -> bytes:
    import gzip
    import io
    b = io.BytesIO()
    with gzip.GzipFile(fileobj=b, mode="wb") as f:
        f.write(df.to_csv(index=False).encode())
    return b.getvalue()
