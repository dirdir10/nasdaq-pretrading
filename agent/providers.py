"""Free data sources only.

* Alpaca Market Data, free "Basic" plan: SIP (all exchanges) minute/daily bars,
  history since 2016, the most recent 15 minutes are not available.
* Yahoo Finance (yfinance, unofficial): company name, sector, float,
  live pre-market price/bid/ask for the short list, news, VIX.
* SEC EDGAR: company names, SIC sector fallback, filings (8-K, S-3, 424B...).
* Nasdaq Trader: list of Nasdaq-listed securities, trading-halt RSS.
* FINRA: daily short-sale volume.

Every method fails soft: it returns empty results and the caller records a warning.
"""
from __future__ import annotations

import io
import os
import re
import time
from collections import deque
from datetime import date, datetime, timedelta, timezone

import pandas as pd
import requests

from .util import NY, chunks, log, now_ny, secret

NASDAQ_LISTED = "https://www.nasdaqtrader.com/dynamic/SymDir/nasdaqlisted.txt"
HALTS_RSS = "https://www.nasdaqtrader.com/rss.aspx?feed=tradehalts"
SEC_TICKERS = "https://www.sec.gov/files/company_tickers_exchange.json"
SEC_SUBMISSIONS = "https://data.sec.gov/submissions/CIK{cik:010d}.json"
FINRA_SHORT = "https://cdn.finra.org/equity/regsho/daily/CNMSshvol{d}.txt"
ALPACA_BARS = "https://data.alpaca.markets/v2/stocks/bars"

EXCLUDE_NAME = re.compile(
    r"\b(?:warrants?|rights?|units?|preferred|depositary shares? representing|notes due|"
    r"subordinated|debentures?|trust preferred)\b",
    re.I,
)

# SIC code ranges -> broad sector (fallback when Yahoo has no sector)
SIC_SECTORS = [
    (100, 999, "Basic Materials"), (1000, 1499, "Basic Materials"),
    (1500, 1799, "Industrials"), (2000, 2199, "Consumer Defensive"),
    (2200, 2399, "Consumer Cyclical"), (2400, 2799, "Basic Materials"),
    (2800, 2829, "Basic Materials"), (2830, 2839, "Healthcare"),
    (2840, 2899, "Consumer Defensive"), (2900, 2999, "Energy"),
    (3000, 3569, "Industrials"), (3570, 3579, "Technology"),
    (3580, 3659, "Industrials"), (3660, 3699, "Technology"),
    (3700, 3799, "Consumer Cyclical"), (3800, 3840, "Technology"),
    (3841, 3851, "Healthcare"), (3852, 3999, "Industrials"),
    (4000, 4799, "Industrials"), (4800, 4899, "Communication Services"),
    (4900, 4999, "Utilities"), (5000, 5199, "Industrials"),
    (5200, 5999, "Consumer Cyclical"), (6000, 6799, "Financial Services"),
    (7000, 7369, "Consumer Cyclical"), (7370, 7379, "Technology"),
    (7380, 7999, "Industrials"), (8000, 8099, "Healthcare"),
    (8100, 8999, "Industrials"),
]


def sic_to_sector(sic) -> str | None:
    try:
        s = int(sic)
    except (TypeError, ValueError):
        return None
    for lo, hi, name in SIC_SECTORS:
        if lo <= s <= hi:
            return name
    return None


class RateLimiter:
    def __init__(self, per_minute: int):
        self.per_minute = per_minute
        self.calls: deque[float] = deque()

    def wait(self):
        now = time.monotonic()
        while self.calls and now - self.calls[0] > 60:
            self.calls.popleft()
        if len(self.calls) >= self.per_minute:
            time.sleep(60 - (now - self.calls[0]) + 0.05)
        self.calls.append(time.monotonic())


class RealProvider:
    name = "real"

    def __init__(self, cfg: dict):
        self.cfg = cfg
        self.http = requests.Session()
        self.http.headers["User-Agent"] = secret(
            "SEC_USER_AGENT", "nasdaq-pretrading-agent contact@example.com").encode("ascii", "ignore").decode()
        self.alpaca_headers = {
            "APCA-API-KEY-ID": secret("ALPACA_KEY_ID"),
            "APCA-API-SECRET-KEY": secret("ALPACA_SECRET_KEY"),
        }
        self.alpaca_rl = RateLimiter(int(cfg["data"].get("alpaca_per_minute", 180)))
        self.sec_rl = RateLimiter(500)  # SEC allows 10/second
        self._sec_map: dict | None = None
        self._subs: dict[str, dict] = {}
        self._yf_info: dict[str, dict] = {}

    def data_limit(self) -> datetime:
        """Newest minute that the free plan can return."""
        return datetime.now(NY) - timedelta(minutes=self.cfg["data"]["sip_delay_minutes"])

    # ---------------------------------------------------------------- Alpaca
    def _alpaca(self, params: dict) -> dict:
        for attempt in range(6):
            self.alpaca_rl.wait()
            r = self.http.get(ALPACA_BARS, params=params, headers=self.alpaca_headers, timeout=60)
            if r.status_code == 429 or r.status_code >= 500:
                time.sleep(2 ** attempt)
                continue
            if r.status_code != 200:
                raise RuntimeError(f"Alpaca {r.status_code}: {r.text[:200]}")
            return r.json()
        raise RuntimeError("Alpaca: too many retries")

    def _bars(self, symbols, timeframe, start: datetime, end: datetime, per_chunk=200) -> pd.DataFrame:
        rows = []
        for chunk in chunks(sorted(set(symbols)), per_chunk):
            params = {
                "symbols": ",".join(chunk), "timeframe": timeframe,
                "start": start.astimezone(timezone.utc).isoformat().replace("+00:00", "Z"),
                "end": end.astimezone(timezone.utc).isoformat().replace("+00:00", "Z"),
                "limit": 10000, "feed": "sip", "adjustment": "split", "sort": "asc",
            }
            while True:
                js = self._alpaca(params)
                for sym, bars in (js.get("bars") or {}).items():
                    for b in bars:
                        rows.append((sym, b["t"], b["o"], b["h"], b["l"], b["c"], b["v"], b.get("vw", b["c"])))
                tok = js.get("next_page_token")
                if not tok:
                    break
                params["page_token"] = tok
            params.pop("page_token", None)
        df = pd.DataFrame(rows, columns=["symbol", "t", "o", "h", "l", "c", "v", "vw"])
        if not df.empty:
            df["t"] = pd.to_datetime(df["t"], utc=True).dt.tz_convert(NY)
        return df

    def daily_bars(self, symbols, start: date, end: date) -> pd.DataFrame:
        s = datetime.combine(start, datetime.min.time(), NY)
        e = datetime.combine(end, datetime.min.time(), NY) + timedelta(hours=23)
        e = min(e, datetime.now(NY) - timedelta(minutes=self.cfg["data"]["sip_delay_minutes"]))
        df = self._bars(symbols, "1Day", s, e, per_chunk=100)
        if df.empty:
            return pd.DataFrame(columns=["symbol", "date", "o", "h", "l", "c", "v"])
        df["date"] = df["t"].dt.date
        return df[["symbol", "date", "o", "h", "l", "c", "v"]]

    def minute_bars(self, symbols, start: datetime, end: datetime) -> pd.DataFrame:
        limit = datetime.now(NY) - timedelta(minutes=self.cfg["data"]["sip_delay_minutes"])
        end = min(end, limit)
        if end <= start:
            return pd.DataFrame(columns=["symbol", "t", "o", "h", "l", "c", "v", "vw"])
        return self._bars(symbols, "1Min", start, end)

    # --------------------------------------------------------------- Nasdaq
    def universe(self) -> pd.DataFrame:
        r = self.http.get(NASDAQ_LISTED, timeout=60)
        r.raise_for_status()
        lines = [ln for ln in r.text.splitlines() if not ln.startswith("File Creation Time")]
        df = pd.read_csv(io.StringIO("\n".join(lines)), sep="|", dtype=str)
        df = df[(df["Test Issue"] == "N") & (df["ETF"] == "N")]
        df = df[~df["Security Name"].fillna("").str.contains(EXCLUDE_NAME)]
        df = df[df["Symbol"].str.fullmatch(r"[A-Z]{1,5}")]
        out = pd.DataFrame({
            "symbol": df["Symbol"],
            "security_name": df["Security Name"].str.replace(r"\s*-\s*Common Stock.*$", "", regex=True),
            "market_category": df["Market Category"],
            "financial_status": df["Financial Status"],
        })
        return out.reset_index(drop=True)

    def halts(self) -> set[str]:
        try:
            txt = self.http.get(HALTS_RSS, timeout=30).text
        except Exception as e:  # noqa: BLE001
            log.warning("halts RSS failed: %s", e)
            return set()
        today = datetime.now(NY).strftime("%m/%d/%Y")
        halted = set()
        for item in re.findall(r"<item>(.*?)</item>", txt, re.S):
            sym = re.search(r"<ndaq:IssueSymbol>(.*?)</ndaq:IssueSymbol>", item)
            hd = re.search(r"<ndaq:HaltDate>(.*?)</ndaq:HaltDate>", item)
            res = re.search(r"<ndaq:ResumptionTradeTime>(.*?)</ndaq:ResumptionTradeTime>", item)
            if sym and hd and hd.group(1).strip() == today and not (res and res.group(1).strip()):
                halted.add(sym.group(1).strip())
        return halted

    # ------------------------------------------------------------------ SEC
    def sec_map(self) -> dict:
        if self._sec_map is None:
            try:
                js = self.http.get(SEC_TICKERS, timeout=60).json()
                f = js["fields"]
                self._sec_map = {row[f.index("ticker")]: {"cik": row[f.index("cik")], "name": row[f.index("name")]}
                                 for row in js["data"]}
            except Exception as e:  # noqa: BLE001
                log.warning("SEC tickers failed: %s", e)
                self._sec_map = {}
        return self._sec_map

    def _submissions(self, symbol: str) -> dict:
        if symbol in self._subs:          # one download per company per run
            return self._subs[symbol]
        info = self.sec_map().get(symbol)
        if not info:
            return {}
        self.sec_rl.wait()
        try:
            js = self.http.get(SEC_SUBMISSIONS.format(cik=int(info["cik"])), timeout=30).json()
        except Exception as e:  # noqa: BLE001
            log.warning("SEC submissions %s: %s", symbol, e)
            js = {}
        if len(self._subs) > 5000:
            self._subs.clear()
        self._subs[symbol] = js
        return js

    def filings(self, symbol: str, since: datetime, until: datetime) -> list[dict]:
        js = self._submissions(symbol)
        rec = (js.get("filings") or {}).get("recent") or {}
        out = []
        for i, form in enumerate(rec.get("form", [])):
            try:
                t = datetime.fromisoformat(rec["acceptanceDateTime"][i].replace("Z", "+00:00")).astimezone(NY)
            except Exception:  # noqa: BLE001
                continue
            if since <= t <= until:
                out.append({"form": form, "time": t.isoformat(),
                            "title": (rec.get("primaryDocDescription") or [""] * (i + 1))[i] or form,
                            "items": (rec.get("items") or [""] * (i + 1))[i]})
        return out

    # ---------------------------------------------------------------- Yahoo
    def _yf(self):
        import yfinance as yf  # imported lazily: optional dependency at runtime
        return yf

    def company_info(self, symbols, deadline=None) -> dict[str, dict]:
        out: dict[str, dict] = {}
        for s in symbols:
            if deadline is not None and now_ny() >= deadline:
                log.warning("company_info: stopped at the deadline")
                break
            info = {}
            if self.cfg["data"].get("yahoo_enabled", True):
                try:
                    info = self._yf().Ticker(s).info or {}
                    self._yf_info[s] = info
                except Exception as e:  # noqa: BLE001
                    log.warning("yahoo info %s: %s", s, e)
            sec = self.sec_map().get(s, {})
            sector = info.get("sector")
            if not sector:
                sector = sic_to_sector(self._submissions(s).get("sic")) if sec else None
            out[s] = {
                "name": info.get("longName") or info.get("shortName") or sec.get("name"),
                "sector": sector, "industry": info.get("industry"),
                "float_shares": info.get("floatShares"), "shares_out": info.get("sharesOutstanding"),
                "market_cap": info.get("marketCap"),
                "short_pct_float": info.get("shortPercentOfFloat"),
            }
        return out

    def last_quote(self, symbols, deadline=None) -> dict[str, dict]:
        out = {}
        if not self.cfg["data"].get("yahoo_enabled", True):
            return out
        for s in symbols:
            if deadline is not None and now_ny() >= deadline:
                log.warning("last_quote: stopped at the deadline")
                break
            try:
                tk = self._yf().Ticker(s)
                info = tk.info or {}
                price = info.get("preMarketPrice")
                if not price:
                    h = tk.history(period="1d", interval="1m", prepost=True)
                    price = float(h["Close"].iloc[-1]) if len(h) else None
                out[s] = {"price": price, "bid": info.get("bid"), "ask": info.get("ask"),
                          "time": datetime.now(NY).isoformat()}
            except Exception as e:  # noqa: BLE001
                log.warning("yahoo quote %s: %s", s, e)
        return out

    def news(self, symbol: str, since: datetime, until: datetime) -> list[dict]:
        if not self.cfg["data"].get("yahoo_enabled", True):
            return []
        try:
            items = self._yf().Ticker(symbol).news or []
        except Exception as e:  # noqa: BLE001
            log.warning("yahoo news %s: %s", symbol, e)
            return []
        out = []
        for it in items:
            c = it.get("content") or it
            title = c.get("title")
            ts = c.get("pubDate") or c.get("providerPublishTime")
            try:
                t = (datetime.fromtimestamp(ts, timezone.utc) if isinstance(ts, (int, float))
                     else datetime.fromisoformat(str(ts).replace("Z", "+00:00"))).astimezone(NY)
            except Exception:  # noqa: BLE001
                continue
            if title and since <= t <= until:
                pub = (c.get("provider") or {}).get("displayName") if isinstance(c.get("provider"), dict) else it.get("publisher")
                out.append({"title": title, "time": t.isoformat(), "publisher": pub})
        return out

    def vix(self, as_of: date) -> float | None:
        if not self.cfg["data"].get("yahoo_enabled", True):
            return None
        try:
            h = self._yf().Ticker("^VIX").history(start=as_of - timedelta(days=10), end=as_of)
            return float(h["Close"].iloc[-1]) if len(h) else None
        except Exception as e:  # noqa: BLE001
            log.warning("VIX: %s", e)
            return None

    # ---------------------------------------------------------------- FINRA
    def short_volume(self, d: date) -> dict[str, float]:
        try:
            r = self.http.get(FINRA_SHORT.format(d=d.strftime("%Y%m%d")), timeout=30)
            if r.status_code != 200:
                return {}
            df = pd.read_csv(io.StringIO(r.text), sep="|")
            df = df[df["TotalVolume"] > 0]
            return dict(zip(df["Symbol"], (df["ShortVolume"] / df["TotalVolume"]).round(3)))
        except Exception as e:  # noqa: BLE001
            log.warning("FINRA short volume: %s", e)
            return {}
