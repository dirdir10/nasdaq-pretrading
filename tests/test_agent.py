from datetime import date, datetime, timedelta

import numpy as np
import pandas as pd
import pytest

from agent import catalyst, report
from agent.features import enrich, pm_stats
from agent.providers import RealProvider, sic_to_sector
from agent.trade import monte_carlo, plan_levels, simulate_outcome, size_positions
from agent.util import NY, load_config

CFG = load_config()
D = date(2026, 11, 25)


def bars(sym, start, prices, vol=1000):
    t0 = datetime.combine(D, datetime.strptime(start, "%H:%M").time(), NY)
    rows = []
    for i, p in enumerate(prices):
        rows.append((sym, t0 + timedelta(minutes=i), p, p * 1.001, p * 0.999, p, vol, p))
    return pd.DataFrame(rows, columns=["symbol", "t", "o", "h", "l", "c", "v", "vw"])


def test_pm_stats_basic():
    b = bars("ABC", "07:00", list(np.linspace(10, 11, 100)))
    pm = pm_stats(b, D, datetime.combine(D, datetime.strptime("08:45", "%H:%M").time(), NY))
    r = pm.loc["ABC"]
    assert r["pm_volume"] == 100 * 1000
    assert r["last_price"] == pytest.approx(11.0)
    assert r["pm_high"] == pytest.approx(11 * 1.001)
    assert bool(r["higher_lows"]) is True


def test_pm_stats_respects_cutoff():
    b = bars("ABC", "08:00", [10] * 60 + [20] * 10)  # spike at 09:00 must be ignored at 08:45 cutoff
    pm = pm_stats(b, D, datetime.combine(D, datetime.strptime("08:45", "%H:%M").time(), NY))
    assert pm.loc["ABC", "pm_high"] < 11


def test_plan_levels():
    row = {"pm_high": 10.0, "pm_vwap": 9.6, "atr14": 0.8, "prev_high": 11.0}
    pl = plan_levels(row, CFG["plan"])
    assert pl["entry"] == pytest.approx(10.02)
    assert pl["stop"] < pl["entry"] < pl["target"]
    assert pl["target"] - pl["entry"] == pytest.approx(CFG["plan"]["target_r"] * (pl["entry"] - pl["stop"]), abs=0.02)
    if CFG["plan"].get("stop_mode") == "atr":
        assert pl["entry"] - pl["stop"] == pytest.approx(max(CFG["plan"]["stop_atr_frac"] * 0.8, 10.02 * CFG["plan"]["min_risk_pct"] / 100), abs=0.01)
    assert pl["valid"]


def test_outcome_target_and_stop():
    up = bars("X", "09:30", [10, 10.1, 10.3, 10.6, 11.0, 11.5])
    o = simulate_outcome(up, entry=10.2, stop=9.9, target=10.8, atr_pct=4)
    # the bar opened above the entry (10.30 > 10.20), so the fill is at the open: (10.8-10.3)/0.3 R
    assert o["triggered"] and o["result"] == "target" and o["fill"] == pytest.approx(10.3)
    assert o["r"] == pytest.approx(0.5 / 0.3, abs=0.01)
    down = bars("X", "09:30", [10, 10.25, 10.0, 9.8, 9.5])
    o = simulate_outcome(down, entry=10.2, stop=9.9, target=10.8, atr_pct=4)
    assert o["result"] == "stop" and o["r"] < 0
    flat = bars("X", "09:30", [10] * 20)
    assert simulate_outcome(flat, 10.2, 9.9, 10.8, 4)["result"] == "no_trigger"


def test_monte_carlo_driftless_ratio():
    # with no drift and no time limit pressure, P(target first) ~ (E-S)/(T-S) = 1/3 for a 2R target
    rng = np.random.default_rng(1)
    pool = [list(rng.normal(0, 0.3, 400)) for _ in range(50)]
    r = monte_carlo(10, 9.8, 10.4, 4, pool, steps=2000, n_paths=4000)
    assert 0.25 < r["p_target"] / (r["p_target"] + r["p_stop"]) < 0.40


def test_sizing_respects_budget_and_risk():
    picks = [{"symbol": "A", "entry": 10.0, "stop": 9.6, "target": 10.8, "avg_vol20": 5e6},
             {"symbol": "B", "entry": 50.0, "stop": 48.0, "target": 54.0, "avg_vol20": 5e6}]
    out = size_positions(picks, CFG["budget"])
    for p in out:
        assert p["est_loss"] <= CFG["budget"]["total_usd"] * CFG["budget"]["risk_per_trade_pct"] / 100 + 0.01
        assert p["position_cost"] <= CFG["budget"]["total_usd"] * CFG["budget"]["max_position_pct"] / 100 + 0.01
    assert sum(p["position_cost"] for p in out) <= CFG["budget"]["total_usd"]


def test_catalyst_rules():
    r = catalyst.rule_classify([], [{"title": "XYZ receives FDA approval for lead drug", "time": "t"}])
    assert r["catalyst_score"] >= 7 and not r["dilution_flag"]
    r = catalyst.rule_classify([{"form": "424B5", "title": "Prospectus", "items": ""}],
                               [{"title": "XYZ prices $20M public offering", "time": "t"}])
    assert r["dilution_flag"] and r["catalyst_score"] <= 1


def test_column_order_starts_with_required_fields():
    keys = [c[0] for c in report.COLUMNS[:12]]
    assert keys == ["symbol", "name", "sector", "entry", "target", "stop", "p_target", "p_stop",
                    "profit_per_share", "shares", "position_cost", "est_loss"]
    skills = [c[2] for c in report.COLUMNS[12:]]
    assert skills == sorted(skills), "after the first 12 columns, skills must be in order"


def test_sic_sector():
    assert sic_to_sector(2834) == "Healthcare"
    assert sic_to_sector(7372) == "Technology"
    assert sic_to_sector(None) is None


class FakeResp:
    def __init__(self, js=None, text="", status=200):
        self._js, self.text, self.status_code = js, text, status

    def json(self):
        return self._js

    def raise_for_status(self):
        pass


def test_alpaca_parsing_and_paging(monkeypatch):
    p = RealProvider(CFG)
    pages = [
        {"bars": {"AAA": [{"t": "2026-11-25T13:00:00Z", "o": 1, "h": 2, "l": 0.5, "c": 1.5, "v": 100, "vw": 1.2}]},
         "next_page_token": "x"},
        {"bars": {"BBB": [{"t": "2026-11-25T13:01:00Z", "o": 3, "h": 4, "l": 2.5, "c": 3.5, "v": 200, "vw": 3.2}]},
         "next_page_token": None},
    ]
    calls = []

    def fake_get(url, params=None, headers=None, timeout=None):
        calls.append(dict(params))
        return FakeResp(pages[len(calls) - 1])

    monkeypatch.setattr(p.http, "get", fake_get)
    df = p._bars(["AAA", "BBB"], "1Min", datetime(2026, 11, 25, 4, tzinfo=NY), datetime(2026, 11, 25, 9, tzinfo=NY))
    assert list(df["symbol"]) == ["AAA", "BBB"]
    assert calls[1]["page_token"] == "x" and calls[0]["feed"] == "sip"
    assert str(df["t"].dt.tz) == "America/New_York" and df["t"].iloc[0].hour == 8


def test_universe_parsing(monkeypatch):
    p = RealProvider(CFG)
    txt = ("Symbol|Security Name|Market Category|Test Issue|Financial Status|Round Lot Size|ETF|NextShares\n"
           "AAPL|Apple Inc. - Common Stock|Q|N|N|100|N|N\n"
           "QQQ|Invesco QQQ Trust|G|N|N|100|Y|N\n"
           "ABCDW|ABC Corp - Warrants|S|N|N|100|N|N\n"
           "ZXZZT|Test|G|Y|N|100|N|N\n"
           "File Creation Time: 1125202608:01|||||||\n")
    monkeypatch.setattr(p.http, "get", lambda *a, **k: FakeResp(text=txt))
    u = p.universe()
    assert list(u["symbol"]) == ["AAPL"] and u["security_name"].iloc[0] == "Apple Inc."


def test_finra_short_volume(monkeypatch):
    p = RealProvider(CFG)
    txt = "Date|Symbol|ShortVolume|ShortExemptVolume|TotalVolume|Market\n20261125|AAA|50|0|100|B,Q,N\n"
    monkeypatch.setattr(p.http, "get", lambda *a, **k: FakeResp(text=txt))
    assert p.short_volume(D) == {"AAA": 0.5}


def test_secret_strips_bom_and_whitespace(monkeypatch):
    from agent.util import secret
    monkeypatch.setenv("X_KEY", "﻿PKABC123\r\n")
    assert secret("X_KEY") == "PKABC123"
    monkeypatch.setenv("X_UA", "﻿agent me@example.com ")
    p = RealProvider(CFG)
    monkeypatch.setenv("SEC_USER_AGENT", "﻿agent me@example.com")
    monkeypatch.setenv("ALPACA_KEY_ID", "﻿PK1")
    p = RealProvider(CFG)
    p.http.headers["User-Agent"].encode("latin-1")  # must not raise
    assert p.alpaca_headers["APCA-API-KEY-ID"] == "PK1"
    assert secret("MISSING", "d") == "d"


def test_pm_stats_symbols_missing_in_one_window():
    # real data: stock A trades only early, B only late, C in both -> must not crash (bug of 28.11.2026)
    a = bars("AAA", "07:00", [5.0] * 20)
    b = bars("BBB", "08:20", [7.0] * 20)
    c = bars("CCC", "07:40", list(np.linspace(9, 10, 60)))
    pm = pm_stats(pd.concat([a, b, c]), D, datetime.combine(D, datetime.strptime("08:45", "%H:%M").time(), NY))
    assert set(pm.index) == {"AAA", "BBB", "CCC"}
    assert not pm.loc["AAA", "higher_lows"] and not pm.loc["BBB", "higher_lows"]
    assert bool(pm.loc["CCC", "higher_lows"])


def test_full_backtest_analysis():
    from agent.fullbt import analyze_results
    rng = np.random.default_rng(3)
    rows = []
    for i in range(300):
        trig = bool(rng.random() < 0.7)
        res = rng.choice(["target", "stop", "timeout"]) if trig else "no_trigger"
        r = {"target": 2.0, "stop": -1.0, "timeout": 0.2, "no_trigger": 0.0}[res]
        rows.append({"date": f"2025-{1 + i % 12:02d}-{1 + i % 27:02d}", "symbol": f"S{i}", "picked": i % 5 == 0,
                     "score": float(rng.random() * 100), "p_target": float(rng.random() * 60), "p_trigger": float(rng.random() * 100),
                     "ev_r": 0.2, "dilution_flag": False, "entry": 10.0, "gap_pct": 8.0, "strength": 7.0, "pm_vol_pct_avg": 30.0,
                     "last_price": 9.0, "catalyst_type": "דוח חזק", "regime": "נייטרלי", "triggered": trig, "result": res,
                     "r": r, "mfe_window_r": 2.5 if res == "target" else 0.5, "mae_window_r": -0.5, "pnl_usd": r * 100})
    s = analyze_results(rows, [{"date": r["date"]} for r in rows], CFG)
    assert s["headline"]["picks"] == 60
    assert s["baselines"][0]["key"] == "picks" and len(s["variants"]) == 5
    assert len(s["score_quintiles"]) == 5 and s["equity"]


def test_sane_spread_ignores_bogus_premarket_quotes():
    from agent.pipeline import sane_spread
    assert sane_spread(111.30, 111.36, 111.32) == pytest.approx(0.0539, abs=0.001)
    assert sane_spread(100.0, 112.0, 111.32) is None      # stale bid far from the price (COIN, 1.12.2026)
    assert sane_spread(0, 15.6, 15.5) is None             # placeholder bid
    assert sane_spread(None, None, 10) is None


def test_monte_carlo_invalid_stop_does_not_crash():
    from agent.trade import monte_carlo
    r = monte_carlo(2.0, -0.5, 9.5, 80.0, [])
    assert r["mc_source"] == "invalid" and r["ev_r"] < 0


def test_shadow_model_trains_and_picks_on_demo_library():
    from agent.shadow import ShadowModel
    from agent.util import load_config
    cfg = load_config()
    lib = pd.read_parquet("cache/library_demo_v2.parquet") if __import__("os").path.exists("cache/library_demo_v2.parquet") else None
    if lib is None:
        pytest.skip("demo library not built yet")
    lib["date"] = pd.to_datetime(lib["date"]).dt.date
    last = sorted(lib["date"].unique())[-1]
    m = ShadowModel(cfg, min_events=100).fit(lib, last)
    assert m.ok, m.error
    today = lib[lib["date"] == last].set_index("symbol").copy()
    today["p_trigger"] = 60.0
    today["plan_valid"] = True
    out = m.pick(today, last, {"day_events": len(today), "day_gap_med": float(today["gap_pct"].median())})
    assert out["enabled"] and len(out["picks"]) <= 5 and set(out["picks"]) <= set(today.index)


def test_journal_verdict():
    from agent.main import verdict
    assert verdict({"triggered": False}).startswith("לא הופעלה")
    assert verdict({"triggered": True, "result": "target", "r": 3}).startswith("נכונה")
    assert verdict({"triggered": True, "result": "stop", "r": -1}).startswith("שגויה")
    assert verdict({"triggered": True, "result": "timeout", "r": 0.4}) == "נכונה חלקית – רווח בסגירה"
    assert verdict({"triggered": True, "result": "timeout", "r": -0.2}) == "שגויה – הפסד בסגירה"
