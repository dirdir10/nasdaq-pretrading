"""The morning run (skills 0-13). The same class runs live, in the demo and in the back-test."""
from __future__ import annotations

from datetime import date, datetime, time as dtime, timedelta

import numpy as np
import pandas as pd

from . import catalyst, data as D, report
from .features import daily_features, enrich, model_matrix, pm_stats, stats_as_of
from .learn import Model, data_cutoff, update_library
from .trade import monte_carlo, neighbors, plan_levels, size_positions
from .util import NY, fnum, hhmm, log, now_ny, sleep_until


def sane_spread(bid, ask, price):
    """Spread % only when the quote is believable. Before the open Yahoo often returns stale or
    placeholder bid/ask (seen 1.12.2026: COIN 11%, IREN 133%), which wrongly blocked every stock."""
    try:
        bid, ask, price = float(bid), float(ask), float(price)
    except (TypeError, ValueError):
        return None
    if bid <= 0 or ask <= bid or price <= 0:
        return None
    if abs(bid / price - 1) > 0.03 or abs(ask / price - 1) > 0.03:   # quote not near the current price
        return None
    return (ask - bid) / ((ask + bid) / 2) * 100


class Context:
    """Things that are loaded once and reused (also across back-test days)."""

    def __init__(self, cfg, provider, store=None):
        self.cfg, self.p, self.store = cfg, provider, store
        self.universe = self.daily = self.dfeat = self.lib = None
        self.cache_tag = ""


class MorningRun:
    def __init__(self, ctx: Context, day: date, status=None, clock=None, mode="live"):
        self.ctx, self.cfg, self.p = ctx, ctx.cfg, ctx.p
        self.day, self.status, self.clock, self.mode = day, status, clock, mode
        sc = self.cfg["schedule"]
        self.deadline = hhmm(day, sc["hard_deadline"])
        # watchdog time: from here on only the fast path runs, so the list is out before the deadline
        self.urgent_at = hhmm(day, sc["watchdog"]) if sc.get("watchdog") else self.deadline - timedelta(minutes=4)
        self.cancelled = False
        self.partial = False
        self.regime = {}
        self.model = Model()
        self.session = D.session_info(day)
        self.shadow = None                       # parallel trial: never changes the official picks
        if mode == "live" and (self.cfg.get("shadow") or {}).get("enabled"):
            from .shadow import ShadowModel
            self.shadow = ShadowModel(self.cfg)
        self.day_ctx = {}

    # -------------------------------------------------------------- helpers
    def now(self):
        return self.clock.now() if self.clock else now_ny()

    def urgent(self):
        return self.now() >= self.urgent_at

    def st(self, fn, *a, **k):
        if self.status and not self.cancelled:
            getattr(self.status, fn)(*a, **k)

    def tick(self, s=20):
        if self.clock:
            self.clock.tick(s)

    # -------------------------------------------------------------- prepare
    def prepare(self):
        cfg, ctx = self.cfg, self.ctx
        if ctx.universe is None:
            self.st("start", "universe")
            ctx.universe = D.load_universe(self.p, now_ny().date())
            self.st("done", "universe", f"{len(ctx.universe):,} מניות רגילות (בלי ETF, וורנטים, זכויות)")
            self.tick()
        if ctx.daily is None:
            self.st("start", "daily", "טוען נרות יומיים")
            ctx.daily = D.load_daily(self.p, ctx.universe["symbol"], max(self.day, now_ny().date() if self.mode == "live" else self.day),
                                     cfg["data"]["daily_history_days"], tag=ctx.cache_tag)
            ctx.dfeat = daily_features(ctx.daily, cfg["filters"]["min_gap_pct"])
            self.st("done", "daily", f"{ctx.daily['symbol'].nunique():,} מניות, {len(ctx.daily):,} נרות")
            self.tick(60)
        self.st("start", "library", "מעדכן ספריית בקרי פער")
        if ctx.lib is None or self.mode == "live":
            try:
                ctx.lib = update_library(self.p, cfg, ctx.daily, ctx.dfeat, self.day,
                                         max_new_days=None if self.mode != "live" else 5,
                                         deadline=(hhmm(self.day, cfg["schedule"]["scans"][1]) if self.mode == "live"
                                                   else getattr(ctx, "lib_deadline", None)),
                                         status_cb=lambda m: self.st("start", "library", m), tag=ctx.cache_tag)
            except Exception as e:  # noqa: BLE001
                log.warning("library failed: %s", e)
                self.st("warn", f"ספריית הלמידה לא עודכנה: {e}")
                ctx.lib = ctx.lib if ctx.lib is not None else pd.DataFrame()
        self.model.fit(ctx.lib, self.day)
        if self.shadow is not None:
            self.shadow.fit(ctx.lib, self.day)
        nlib = int((ctx.lib["date"] < self.day).sum()) if ctx.lib is not None and not ctx.lib.empty else 0
        auc = f", AUC {self.model.auc:.2f}" if self.model.auc else ""
        msg = (f"{nlib:,} בקרי פער בספרייה; מודל אומן על {self.model.n:,} עסקאות{auc}" if self.model.clf
               else f"{nlib:,} בקרי פער בספרייה; מעט מדי לאימון מודל – דירוג לפי כללים")
        self.st("done", "library", msg)
        self.tick(30)

    # ----------------------------------------------------------------- scan
    def scan(self, sid: str, collector: D.PremarketCollector, at: datetime) -> pd.DataFrame:
        f = self.cfg["filters"]
        self.st("start", sid, f"מושך נרות טרום-מסחר עד {at.strftime('%H:%M')}")
        cutoff = at - timedelta(minutes=self.cfg["data"]["sip_delay_minutes"])
        bars = collector.update(cutoff)
        pm = pm_stats(bars, self.day, cutoff)
        st = stats_as_of(self.ctx.dfeat, self.day, collector.symbols)
        df = enrich(pm, st)
        self._regime(df)
        df = df.drop(index=[s for s in D.INDEX_ETFS if s in df.index])
        df["qqq_gap_pct"] = self.regime.get("qqq_gap_pct") or 0.0
        if self.shadow is not None:
            try:
                from .shadow import day_context
                self.day_ctx = day_context(df, self.cfg)
            except Exception as e:  # noqa: BLE001
                log.warning("day context: %s", e)
        m = ((df["last_price"].between(f["min_price"], f["max_price"])) & (df["gap_pct"] >= f["min_gap_pct"])
             & (df["gap_pct"] <= f.get("max_gap_pct", 1e9))
             & (df["pm_vol_pct_avg"] <= f.get("max_pm_vol_pct_of_avg", 1e9))
             & (df["pm_volume"] >= f["min_pm_volume"]) & (df["pm_dollar_vol"] >= f["min_pm_dollar_volume"])
             & (df["pm_vol_pct_avg"] >= f["min_pm_vol_pct_of_avg"]) & (df["avg_vol20"] >= f["min_avg_volume_20d"]))
        sl = df[m].copy()
        sl["scan_score"] = sl["gap_pct"].rank(pct=True) + np.log10(sl["pm_dollar_vol"]).rank(pct=True) \
            + sl["pm_vol_pct_avg"].rank(pct=True) + sl["strength"] / 10
        sl = sl.sort_values("scan_score", ascending=False).head(f["shortlist_size"])
        sl["scan_rank"] = range(1, len(sl) + 1)
        self.st("done", sid, f"נסרקו {len(df):,} מניות עם מסחר בבוקר; {int(m.sum())} עברו סינון; ברשימה הקצרה {len(sl)}"
                f" (נתונים עד {cutoff.strftime('%H:%M')})")
        return sl

    def _regime(self, df):
        q = df.loc["QQQ", "gap_pct"] if "QQQ" in df.index else None
        s = df.loc["SPY", "gap_pct"] if "SPY" in df.index else None
        if "vix" not in self.regime:
            try:
                v = self.p.vix(self.day)
                self.regime["vix"] = round(float(v), 2) if v is not None else None
            except Exception:  # noqa: BLE001
                self.regime["vix"] = None
        vix = self.regime.get("vix")
        mult, label = 1.0, "נייטרלי" if q is not None else "לא ידוע (אין נתוני QQQ)"
        if q is not None:
            if q <= -2:
                mult, label = 0.6, "שלילי חזק"
            elif q <= -1:
                mult, label = 0.8, "שלילי"
            elif q >= 0.5:
                mult, label = 1.05, "חיובי"
        if vix and vix >= 25:
            mult *= 0.85
            label += " · VIX גבוה"
        self.regime.update(qqq_gap_pct=fnum(q, 2), spy_gap_pct=fnum(s, 2),
                           regime=label, regime_mult=round(mult, 3))
        if self.status:
            self.status.doc["regime"] = self.regime

    # ------------------------------------------------------------- analyze
    def analyze(self, sl: pd.DataFrame, collector, fast: bool = False) -> dict:
        """fast=True: no external sources (SEC/Yahoo/news), fewer simulation paths - takes seconds.
        Used by the watchdog when the full analysis is not finished in time."""
        cfg = self.cfg
        if fast:
            self.partial = True
        syms = list(sl.index)
        cutoff_dt = data_cutoff(cfg, self.day)
        rows = {s: sl.loc[s].to_dict() for s in syms}
        for s in syms:
            rows[s]["symbol"] = s
        prev = D.previous_sessions(self.day, 1)
        prev_close_dt = datetime.combine(prev[-1], dtime(16, 0), NY) if prev else cutoff_dt - timedelta(days=1)

        # skill 5 - catalysts (+ company info, halts, short volume)
        if not self.urgent() and not fast:
            self.st("start", "catalyst", f"{len(syms)} מניות: דיווחי SEC, חדשות, פרטי חברה")
            try:
                cats = catalyst.analyze(self.p, syms, prev_close_dt, self.now(), cfg["data"]["gemini_model"],
                                        deadline=None if self.mode != "live" else self.urgent_at)
                for s, c in cats.items():
                    rows[s].update(c)
                src = next(iter(cats.values()))["catalyst_source"] if cats else "-"
                self.st("done", "catalyst", f"נותחו {len(cats)} מניות (מקור: {src})")
            except Exception as e:  # noqa: BLE001
                self.st("fail", "catalyst", e)
            self.tick(60)
        else:
            self.partial = True
            self.st("skip", "catalyst", "דולג: קרוב למועד היעד")

        self.st("start", "history", "פרטי חברה, היסטוריית פערים, מבנה הבוקר")
        info, halted, shv = {}, set(), {}
        dl = None if self.mode != "live" else self.urgent_at
        if not fast:
            try:
                info = self.p.company_info(syms, deadline=dl)
            except Exception as e:  # noqa: BLE001
                self.st("warn", f"פרטי חברה: {e}")
            try:
                halted = self.p.halts() if self.mode == "live" else set()
            except Exception:  # noqa: BLE001
                halted = set()
            try:
                shv = self.p.short_volume(prev[-1]) if prev else {}
            except Exception:  # noqa: BLE001
                shv = {}
        cat_ = (self.universe_map() or {})
        for s in syms:
            i = info.get(s, {})
            r = rows[s]
            r["name"] = i.get("name") or cat_.get(s)
            for k in ("sector", "industry", "float_shares", "market_cap", "short_pct_float"):
                r[k] = i.get(k)
            r["short_vol_ratio"] = shv.get(s)
            r["halted"] = s in halted
            r["session_close"] = self.session["close"].strftime("%H:%M") if self.session else None
        self.st("done", "history", f"{len(info)} מניות; {len(halted)} בעצירת מסחר")
        self.tick(30)

        # skill 3 - live price check (Yahoo) for the short list
        if self.mode == "live" and not fast:
            sleep_until(min(hhmm(self.day, cfg["schedule"]["yahoo_check"]), self.urgent_at), self.clock)
        self.st("start", "quote", "מחיר עדכני לרשימה הקצרה")
        try:
            if fast:
                q = {}
            elif self.mode == "backtest":
                t = hhmm(self.day, cfg["schedule"]["yahoo_check"])
                mb = self.p.minute_bars(syms, t - timedelta(minutes=20), t)
                q = {s: {"price": float(g["c"].iloc[-1]), "bid": None, "ask": None,
                         "high": float(g["h"].max())} for s, g in mb.groupby("symbol")}
            elif self.p.name == "demo":
                q = self.p.last_quote(syms, at=self.now())
            else:
                q = self.p.last_quote(syms, deadline=dl)
            for s, qq in q.items():
                r = rows[s]
                px = qq.get("price")
                if px:
                    r["price_check"] = px
                    r["pm_high"] = max(r["pm_high"], qq.get("high") or px)
                r["spread_pct"] = sane_spread(qq.get("bid"), qq.get("ask"), px or r.get("last_price"))
            self.st("done", "quote", f"התקבל מחיר עדכני ל-{len(q)}/{len(syms)} מניות")
        except Exception as e:  # noqa: BLE001
            self.st("fail", "quote", e)
        self.tick(30)

        # skill 9 - model probability
        self.st("start", "score", "מודל")
        df = pd.DataFrame.from_dict(rows, orient="index")
        df["p_model"] = (self.model.predict(df) * 100) if self.model.clf else np.nan
        for k, v in self.regime.items():
            df[k] = [v] * len(df)
        self.st("done", "score", "חושבה הסתברות מודל" if self.model.clf else "אין מודל – ממשיך עם מונטה קרלו וכללים")

        # skill 10 - plan
        self.st("start", "plan")
        R = {s: r.to_dict() for s, r in df.iterrows()}
        for s, r in R.items():
            pl = plan_levels(r, cfg["plan"])
            r.update({k: v for k, v in pl.items() if k != "valid"})
            r["plan_valid"] = pl["valid"]
            r["entry_trigger"] = "פריצת שיא הבוקר (Buy Stop)"
            r["valid_until"] = cfg["schedule"].get("entry_valid_until", "10:30")
            r["cancel_if"] = f"פתיחה מתחת ל-{r['pm_vwap']:.2f} (VWAP)"
        self.st("done", "plan", f"{sum(r['plan_valid'] for r in R.values())}/{len(R)} תוכניות בתוך מגבלת הסיכון")
        self.tick(10)

        # skill 11 - Monte Carlo
        self.st("start", "mc", "מסלולי מחיר לכל מניה")
        mcc = cfg["montecarlo"]
        lib = self.ctx.lib
        lib_hist = lib[lib["date"] < self.day] if lib is not None and not lib.empty else pd.DataFrame()
        n_paths = mcc["paths"] if not (self.urgent() or fast) else 2000
        steps = int((self.window_end() - hhmm(self.day, "09:30")).total_seconds() // 60)
        X = model_matrix(df)
        for s, r in R.items():
            pool, ptrig, nwin, nn = [], None, None, 0
            if len(lib_hist) >= mcc["min_neighbors"]:
                nb = neighbors(lib_hist, X.loc[s], min(mcc["neighbors"], len(lib_hist)))
                nn = len(nb)
                ptrig = float(nb["triggered"].mean()) * 100
                tr = nb[nb["triggered"]]
                nwin = float(tr["win"].mean()) * 100 if len(tr) else None
                pool = list(tr["path"])
            r.update(monte_carlo(r["entry"], r["stop"], r["target"], r["atr_pct"], pool, steps=steps,
                                 n_paths=n_paths, block=mcc["block"], cost_pct=mcc["cost_pct"]))
            r.update(p_trigger=ptrig, neighbors_win_rate=nwin, mc_neighbors=nn)
        self.st("done", "mc", f"{len(R)} מניות; {n_paths:,} מסלולים למניה")
        self.tick(20)
        df = pd.DataFrame.from_dict(R, orient="index")

        # skill 9 (cont.) - final score
        pm_ = (pd.to_numeric(df["p_model"], errors="coerce").fillna(pd.to_numeric(df["neighbors_win_rate"], errors="coerce"))
               .fillna(df["p_target"].astype(float)) / 100)
        cat = pd.to_numeric(df.get("catalyst_score", pd.Series(0, index=df.index)), errors="coerce").fillna(0)
        norm = lambda x, lo, hi: ((x - lo) / (hi - lo)).clip(0, 1)  # noqa: E731
        sc = 100 * (0.45 * norm(pm_, 0.15, 0.6) + 0.35 * norm(df["ev_r"], -0.3, 0.6) + 0.20 * cat / 10)
        sc *= self.regime.get("regime_mult", 1.0)
        dil = df.get("dilution_flag", pd.Series(False, index=df.index)).map(lambda v: bool(v) if v == v and v is not None else False)
        sc[dil] *= 0.3
        sc[df["halted"].map(bool)] = 0
        df["score"] = sc.round(1)

        # skill 12 - risk & selection
        self.st("start", "risk")
        reasons = {}
        for s, r in df.iterrows():
            why = []
            if not r["plan_valid"]:
                why.append("סטופ רחוק מדי")
            if r["ev_r"] < mcc["min_ev_r"]:
                why.append(f"תוחלת נמוכה ({r['ev_r']:.2f}R)")
            mpt = mcc.get("min_p_trigger")
            if mpt and pd.notna(r.get("p_trigger")) and r["p_trigger"] < mpt:
                why.append(f"סיכוי הפעלה נמוך ({r['p_trigger']:.0f}%)")
            if dil[s]:
                why.append("דילול/הנפקה")
            if r["halted"]:
                why.append("עצירת מסחר")
            if pd.notna(r.get("spread_pct")) and r["spread_pct"] > cfg["filters"]["max_spread_pct"]:
                why.append("מרווח רחב")
            reasons[s] = why
        ok = df[[not reasons[s] for s in df.index]].sort_values("score", ascending=False)
        recs = [dict(r, symbol=s) for s, r in ok.iterrows()]
        picks = size_positions(recs, cfg["budget"])
        for i, p in enumerate(picks, 1):
            p["rank"] = i
        picked = {p["symbol"] for p in picks}
        for p in recs:
            if p["symbol"] not in picked:
                reasons[p["symbol"]] = [p.get("skip_reason") or "מעבר למספר הפוזיציות"]
        self.st("done", "risk", f"{len(picks)} המלצות; סך עלות ${sum(p['position_cost'] for p in picks):,.0f}; "
                f"סך סיכון ${sum(p['est_loss'] for p in picks):,.0f}")
        watch = []
        for s, r in df.sort_values("score", ascending=False).iterrows():
            if s in picked:
                continue
            d = dict(r, symbol=s)
            d["skip_reason"] = " · ".join(reasons.get(s) or [])
            watch.append(report.clean_row(d))
        shadow = self.shadow.pick(df, self.day, self.day_ctx) if self.shadow is not None else None
        if shadow and shadow.get("scores"):
            for row in watch:
                row.update(shadow["scores"].get(row["symbol"], {}))
        out = {"picks": [report.clean_row(p) for p in picks], "watchlist": watch, "raw_picks": picks, "shadow": shadow}
        if shadow and shadow.get("scores"):
            for row in out["picks"]:
                row.update(shadow["scores"].get(row["symbol"], {}))
            shadow = dict(shadow)
            shadow.pop("scores")
            out["shadow"] = shadow
        return out

    def window_end(self):
        """End of the trade window, never after the (possibly early) close."""
        we = hhmm(self.day, self.cfg["schedule"]["window_end"])
        return min(we, self.session["close"]) if self.session else we

    def entry_until(self):
        return hhmm(self.day, self.cfg["schedule"].get("entry_valid_until", "10:30"))

    def universe_map(self):
        u = self.ctx.universe
        return dict(zip(u["symbol"], u["security_name"])) if u is not None else {}

    # --------------------------------------------------------------- output
    def doc(self, result: dict, stage: str) -> dict:
        cfg = self.cfg
        return {
            "date": self.day.isoformat(), "stage": stage, "generated_at": self.now().isoformat(timespec="seconds"),
            "partial": self.partial, "deadline": self.deadline.isoformat(),
            "data_cutoff": data_cutoff(cfg, self.day).isoformat(), "regime": self.regime,
            "model": {"trained_on": self.model.n, "auc": self.model.auc, "base_rate": self.model.base_rate},
            "budget": cfg["budget"], "columns": report.columns_meta(),
            "picks": result.get("picks", []), "watchlist": result.get("watchlist", []),
            "shadow": result.get("shadow"), "provider": self.p.name,
        }
