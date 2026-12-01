"""Skills 1-3 data plumbing: calendar, universe, daily history cache, pre-market collection."""
from __future__ import annotations

import json
from datetime import date, datetime, time as dtime, timedelta

import pandas as pd

from .util import CACHE, NY, log

INDEX_ETFS = ["QQQ", "SPY"]


# --------------------------------------------------------- skill 1: calendar
def sessions(start: date, end: date) -> pd.DataFrame:
    """Trading sessions (date, open, close in NY time). Falls back to weekdays."""
    try:
        import pandas_market_calendars as mcal
        cal = mcal.get_calendar("XNYS")  # Nasdaq follows the same holidays / early closes
        sch = cal.schedule(start_date=start, end_date=end)
        return pd.DataFrame({
            "date": [d.date() for d in sch.index],
            "open": sch["market_open"].dt.tz_convert(NY).to_list(),
            "close": sch["market_close"].dt.tz_convert(NY).to_list(),
        })
    except Exception as e:  # noqa: BLE001
        log.warning("calendar fallback: %s", e)
        days = pd.bdate_range(start, end).date
        return pd.DataFrame({"date": days,
                             "open": [datetime.combine(d, dtime(9, 30), NY) for d in days],
                             "close": [datetime.combine(d, dtime(16, 0), NY) for d in days]})


def session_info(d: date) -> dict | None:
    s = sessions(d, d)
    if s.empty:
        return None
    r = s.iloc[0]
    return {"date": d, "open": r["open"], "close": r["close"]}


def previous_sessions(d: date, n: int) -> list[date]:
    s = sessions(d - timedelta(days=n * 2 + 20), d - timedelta(days=1))
    return list(s["date"])[-n:]


# --------------------------------------------------------- skill 2: universe
def load_universe(provider, today: date) -> pd.DataFrame:
    CACHE.mkdir(exist_ok=True)
    f = CACHE / f"universe_{provider.name}.json"
    if f.exists():
        js = json.loads(f.read_text())
        if js.get("date") == today.isoformat():
            return pd.DataFrame(js["rows"])
    try:
        df = provider.universe()
        f.write_text(json.dumps({"date": today.isoformat(), "rows": df.to_dict("records")}))
        return df
    except Exception as e:  # noqa: BLE001
        if f.exists():
            log.warning("universe download failed, using cached list: %s", e)
            return pd.DataFrame(json.loads(f.read_text())["rows"])
        raise


# ----------------------------------------------------- skill 6: daily history
def load_daily(provider, symbols, as_of: date, days: int, tag: str = "") -> pd.DataFrame:
    """Incremental cache of ~2 years of daily bars (+ QQQ/SPY). `tag` keeps a separate cache (full back-test)."""
    CACHE.mkdir(exist_ok=True)
    f = CACHE / f"daily_{provider.name}{tag}.parquet"
    want = sorted(set(symbols) | set(INDEX_ETFS))
    start = as_of - timedelta(days=int(days * 1.45))
    end = as_of - timedelta(days=1)
    old = pd.read_parquet(f) if f.exists() else pd.DataFrame(columns=["symbol", "date", "o", "h", "l", "c", "v"])
    if not old.empty:
        old["date"] = pd.to_datetime(old["date"]).dt.date
        if old["date"].min() > start + timedelta(days=10):   # cache too short for the history asked for
            log.info("daily cache starts %s, need %s - downloading the full history", old["date"].min(), start)
            old = old.iloc[0:0]
    parts = [old]
    have = set(old["symbol"]) if not old.empty else set()
    new_syms = [s for s in want if s not in have]
    if new_syms:
        parts.append(provider.daily_bars(new_syms, start, end))
    if have:
        last = old["date"].max()
        if last < end:
            parts.append(provider.daily_bars(sorted(have & set(want)), last + timedelta(days=1), end))
    df = pd.concat([p for p in parts if not p.empty], ignore_index=True) if any(not p.empty for p in parts) else old
    df = df.drop_duplicates(["symbol", "date"], keep="last")
    df = df[df["date"] >= start]
    df.to_parquet(f, index=False)
    return df[df["date"] < as_of]


# ------------------------------------------------ skill 3: pre-market minutes
class PremarketCollector:
    """Keeps today's pre-market minute bars and fetches only what is new."""

    def __init__(self, provider, day: date, symbols):
        self.p, self.day = provider, day
        self.symbols = sorted(set(symbols) | set(INDEX_ETFS))
        self.bars = pd.DataFrame(columns=["symbol", "t", "o", "h", "l", "c", "v", "vw"])
        self.fetched_to = datetime.combine(day, dtime(4, 0), NY)

    def update(self, until: datetime) -> pd.DataFrame:
        if until > self.fetched_to:
            new = self.p.minute_bars(self.symbols, self.fetched_to, until)
            if not new.empty:
                self.bars = new if self.bars.empty else pd.concat([self.bars, new], ignore_index=True)
                self.bars = self.bars.drop_duplicates(["symbol", "t"], keep="last")
            self.fetched_to = max(self.fetched_to, min(until, self.p.data_limit()))
        return self.bars
