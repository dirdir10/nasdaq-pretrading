"""Synthetic market used for tests, demos and dry runs (no network, no keys).

It produces the same shapes as RealProvider. Gap days with strong, orderly
pre-market action get a small positive drift after the open, so the learning
and back-test code have a (fake) pattern to find.
"""
from __future__ import annotations

import hashlib
from datetime import date, datetime, time as dtime, timedelta

import numpy as np
import pandas as pd

from .util import NY

SECTORS = ["Technology", "Healthcare", "Consumer Cyclical", "Industrials",
           "Financial Services", "Energy", "Communication Services", "Basic Materials"]


def _seed(*parts) -> int:
    return int(hashlib.md5("|".join(map(str, parts)).encode()).hexdigest()[:8], 16)


class DemoProvider:
    name = "demo"

    def __init__(self, cfg: dict, n_symbols: int = 240, end: date | None = None):
        self.cfg = cfg
        self.n = n_symbols
        self.symbols = [self._sym(i) for i in range(n_symbols)] + ["QQQ", "SPY"]
        self.end = end or date.today()
        self.days = pd.bdate_range(self.end - timedelta(days=800), self.end + timedelta(days=10)).date
        self._daily = self._make_daily()
        self._rows = {(r.symbol, r.date): r for r in self._daily.itertuples(index=False)}
        self._prev_close = {}
        for sym, g in self._daily.groupby("symbol"):
            closes, dates = g["c"].to_numpy(), list(g["date"])
            for i in range(1, len(dates)):
                self._prev_close[(sym, dates[i])] = float(closes[i - 1])
        self._mcache = {}

    def data_limit(self):
        return datetime(2100, 1, 1, tzinfo=NY)

    @staticmethod
    def _sym(i: int) -> str:
        a = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        return "D" + a[i // 26 % 26] + a[i % 26] + ("X" if i >= 676 else "")

    def _make_daily(self) -> pd.DataFrame:
        rows = []
        for s in self.symbols:
            rng = np.random.default_rng(_seed(s))
            p = float(np.exp(rng.uniform(np.log(3), np.log(150))))
            vol = rng.uniform(0.02, 0.06) if s not in ("QQQ", "SPY") else 0.009
            avgv = float(np.exp(rng.uniform(np.log(4e5), np.log(2e7))))
            for d in self.days:
                r = np.random.default_rng(_seed(s, d))
                gap = r.normal(0, vol * 0.4)
                if r.random() < 0.05 and s not in ("QQQ", "SPY"):
                    gap = abs(r.normal(0.09, 0.05))  # gap-up day
                o = p * (1 + gap)
                qual = self._quality(s, d)
                drift = (0.6 * (qual - 0.45) * vol) if gap > 0.04 else 0
                c = o * (1 + drift + r.normal(0, vol))
                h = max(o, c) * (1 + abs(r.normal(0, vol / 2)))
                low = min(o, c) * (1 - abs(r.normal(0, vol / 2)))
                v = avgv * (3 if gap > 0.04 else 1) * r.lognormal(0, 0.3)
                rows.append((s, d, o, h, low, c, v, gap, vol))
                p = max(c, 0.5)
        return pd.DataFrame(rows, columns=["symbol", "date", "o", "h", "l", "c", "v", "gap", "vol"])

    @staticmethod
    def _quality(s, d) -> float:
        return float(np.random.default_rng(_seed("q", s, d)).random())

    # ------------------------------------------------------------- interface
    def universe(self) -> pd.DataFrame:
        syms = [s for s in self.symbols if s not in ("QQQ", "SPY")]
        return pd.DataFrame({"symbol": syms,
                             "security_name": [f"Demo Corp {s}" for s in syms],
                             "market_category": "Q", "financial_status": "N"})

    def daily_bars(self, symbols, start: date, end: date) -> pd.DataFrame:
        d = self._daily
        m = d["symbol"].isin(set(symbols)) & (d["date"] >= start) & (d["date"] <= end)
        return d.loc[m, ["symbol", "date", "o", "h", "l", "c", "v"]].reset_index(drop=True)

    def _day_minutes(self, s: str, d: date) -> pd.DataFrame:
        key = (s, d)
        if key in self._mcache:
            return self._mcache[key]
        row = self._rows.get(key)
        pc = self._prev_close.get(key)
        if row is None or pc is None:
            return pd.DataFrame()
        row = row._asdict()
        r = np.random.default_rng(_seed("m", s, d))
        qual = self._quality(s, d)
        gap_day = row["gap"] > 0.04
        t0 = datetime.combine(d, dtime(4, 0), NY)
        n_pm, n_rth = 330, 390
        # pre-market: walk from prev close to open; orderly when quality is high
        noise = r.normal(0, row["vol"] / 25 * (1.6 - qual), n_pm)
        base = np.linspace(np.log(pc), np.log(row["o"]), n_pm)
        pm = np.exp(base + np.cumsum(noise) - np.cumsum(noise)[-1] * np.linspace(0, 1, n_pm))
        sig = row["vol"] / np.sqrt(390) * 1.6
        drift = np.log(row["c"] / row["o"]) / n_rth
        rth = row["o"] * np.exp(np.cumsum(r.normal(drift, sig, n_rth)))
        closes = np.concatenate([pm, rth])
        opens = np.concatenate([[pc], closes[:-1]])
        spread = np.abs(r.normal(0, sig / 2, n_pm + n_rth))
        highs = np.maximum(opens, closes) * (1 + spread)
        lows = np.minimum(opens, closes) * (1 - spread)
        base_v = row["v"] / 390
        pm_v = base_v * (0.03 + 0.08 * qual if gap_day else 0.004) * r.lognormal(0, 0.5, n_pm)
        rth_v = base_v * r.lognormal(0, 0.5, n_rth)
        vols = np.concatenate([pm_v, rth_v]).round()
        ts = [t0 + timedelta(minutes=i) for i in range(n_pm + n_rth)]
        out = pd.DataFrame({"symbol": s, "t": ts, "o": opens, "h": highs, "l": lows,
                            "c": closes, "v": vols, "vw": (highs + lows + closes) / 3})
        # like real data: a quiet stock has no bar in many pre-market minutes (some trade only early or late)
        keep_p = 0.9 if gap_day else r.choice([0.02, 0.15, 0.4])
        keep = np.concatenate([r.random(n_pm) < keep_p, np.ones(n_rth, bool)])
        if not gap_day and r.random() < 0.3:
            keep[n_pm // 2:n_pm] = False  # traded only in the early pre-market
        out = out[keep].reset_index(drop=True)
        if len(self._mcache) > 4000:
            self._mcache.clear()
        self._mcache[key] = out
        return out

    def minute_bars(self, symbols, start: datetime, end: datetime) -> pd.DataFrame:
        out = []
        days = pd.bdate_range(start.date(), end.date()).date
        for d in days:
            for s in symbols:
                m = self._day_minutes(s, d)
                if not m.empty:
                    out.append(m[(m["t"] >= start) & (m["t"] <= end)])
        if not out:
            return pd.DataFrame(columns=["symbol", "t", "o", "h", "l", "c", "v", "vw"])
        return pd.concat(out, ignore_index=True)

    def company_info(self, symbols, deadline=None) -> dict:
        out = {}
        for s in symbols:
            r = np.random.default_rng(_seed("info", s))
            out[s] = {"name": f"Demo Corp {s} Inc.", "sector": SECTORS[r.integers(len(SECTORS))],
                      "industry": "Demo industry", "float_shares": float(r.uniform(5e6, 3e8)),
                      "shares_out": None, "market_cap": float(r.uniform(5e7, 5e10)),
                      "short_pct_float": float(r.uniform(0.01, 0.3))}
        return out

    def last_quote(self, symbols, at: datetime | None = None, deadline=None) -> dict:
        out = {}
        for s in symbols:
            if at is None:
                continue
            m = self.minute_bars([s], at - timedelta(minutes=30), at)
            if len(m):
                p = float(m["c"].iloc[-1])
                out[s] = {"price": p, "bid": p * 0.999, "ask": p * 1.001, "time": at.isoformat()}
        return out

    def halts(self) -> set:
        return set()

    def filings(self, symbol, since, until) -> list:
        r = np.random.default_rng(_seed("f", symbol, since.date()))
        if r.random() < 0.08:
            return [{"form": "424B5", "time": since.isoformat(), "title": "Prospectus supplement (offering)", "items": ""}]
        if r.random() < 0.3:
            return [{"form": "8-K", "time": since.isoformat(), "title": "Results of Operations", "items": "2.02,9.01"}]
        return []

    def news(self, symbol, since, until) -> list:
        r = np.random.default_rng(_seed("n", symbol, since.date()))
        if r.random() < 0.6:
            t = ["reports record quarterly revenue, raises guidance", "announces FDA approval",
                 "signs multi-year contract", "announces proposed public offering"][r.integers(4)]
            return [{"title": f"{symbol} {t}", "time": since.isoformat(), "publisher": "Demo Wire"}]
        return []

    def short_volume(self, d) -> dict:
        return {s: round(float(np.random.default_rng(_seed("sv", s, d)).uniform(0.2, 0.6)), 3) for s in self.symbols}

    def vix(self, as_of) -> float:
        return 17.5
