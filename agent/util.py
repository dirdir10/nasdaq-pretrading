"""Shared helpers: time zone, config, logging."""
from __future__ import annotations

import logging
import os
import time
from datetime import date, datetime, time as dtime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

import yaml

NY = ZoneInfo("America/New_York")
ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "cache"

log = logging.getLogger("agent")


_INVISIBLE = "\ufeff\u200b\u200c\u200d\u2060\u00a0"


def secret(name: str, default: str = "") -> str:
    """Read a secret from the environment and remove invisible characters
    (Windows PowerShell 5.1 adds a BOM \\ufeff when a value is piped to gh)."""
    v = os.environ.get(name)
    if v is None:
        return default
    v = v.strip().strip(_INVISIBLE).strip()
    return v.replace("\r", "").replace("\n", "") or default


def setup_logging() -> None:
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(message)s",
        datefmt="%H:%M:%S",
    )


def load_config(path: Path | None = None) -> dict:
    with open(path or ROOT / "config.yaml", encoding="utf-8") as f:
        return yaml.safe_load(f)


_T0 = time.monotonic()


def now_ny() -> datetime:
    fake = os.environ.get("AGENT_FAKE_NOW")  # for tests: "2026-11-25T08:30" - then runs forward in real time
    if fake:
        return datetime.fromisoformat(fake).replace(tzinfo=NY) + timedelta(seconds=time.monotonic() - _T0)
    return datetime.now(NY)


def hhmm(d: date, s: str) -> datetime:
    h, m = (int(x) for x in s.split(":"))
    return datetime.combine(d, dtime(h, m), NY)


def sleep_until(t: datetime, clock=None) -> None:
    """Sleep until t (NY). `clock` lets demo/backtest runs skip the wait."""
    if clock is not None:
        clock.advance_to(t)
        return
    while True:
        rem = (t - now_ny()).total_seconds()
        if rem <= 0:
            return
        time.sleep(min(rem, 30))


class SimClock:
    """Virtual clock used by demo and backtest runs (no real waiting)."""

    def __init__(self, start: datetime):
        self.t = start

    def now(self) -> datetime:
        return self.t

    def advance_to(self, t: datetime) -> None:
        if t > self.t:
            self.t = t

    def tick(self, seconds: float = 20) -> None:
        self.t += timedelta(seconds=seconds)


def chunks(seq, n):
    seq = list(seq)
    for i in range(0, len(seq), n):
        yield seq[i:i + n]


def fnum(x, nd=2):
    try:
        if x is None:
            return None
        v = float(x)
        if v != v:  # NaN
            return None
        return round(v, nd)
    except (TypeError, ValueError):
        return None
