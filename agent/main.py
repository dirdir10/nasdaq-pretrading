"""Skill 0 – the orchestrator.

    python -m agent.main morning      # live run (GitHub Actions, every trading morning)
    python -m agent.main journal      # evening: what really happened to today's picks
    python -m agent.main backtest     # 5 consecutive trading days (config: backtest.days)
    python -m agent.main bootstrap    # first install: build 2-year history + library, then backtest
    python -m agent.main demo         # full run on synthetic data, no keys needed
"""
from __future__ import annotations

import argparse
import sys
import threading
from datetime import date, datetime, timedelta

import pandas as pd

from . import data as D, report
from .demo import DemoProvider
from .learn import Model, data_cutoff, update_library
from .pipeline import Context, MorningRun
from .providers import RealProvider
from .status import StatusBoard
from .store import Store
from .trade import simulate_outcome
from .util import NY, SimClock, hhmm, load_config, log, now_ny, setup_logging, sleep_until


def _window_end(cfg, d):
    s = D.session_info(d)
    we = hhmm(d, cfg["schedule"]["window_end"])
    return min(we, s["close"]) if s else we


def dashboard_url(cfg):
    g = cfg["github"]
    return f"https://{g['owner']}.github.io/{g['repo']}/"


def make_provider(cfg, demo: bool, demo_end: date | None = None):
    return DemoProvider(cfg, end=demo_end) if demo else RealProvider(cfg)


# ================================================================ morning
def morning(cfg, demo=False, force=False):
    clock = SimClock(hhmm(now_ny().date(), "06:55")) if demo else None
    now = clock.now() if clock else now_ny()
    day = now.date()
    store = Store(cfg, mode="local" if demo else None)
    prev = store.read("status.json") or {}
    if not force and prev.get("date") == day.isoformat() and prev.get("kind") == "morning":
        if prev.get("overall") in ("done", "partial", "closed"):
            log.info("today's run already finished (%s) – exiting", prev["overall"])
            return 0
        if prev.get("overall") == "running":
            upd = datetime.fromisoformat(prev["updated"])
            if (now - upd).total_seconds() < 600:
                log.info("another run is active – exiting")
                return 0
    deadline = hhmm(day, cfg["schedule"]["hard_deadline"])
    if not force and not demo and now < hhmm(day, cfg["schedule"]["wake_earliest"]):
        log.info("too early (%s NY) – a later scheduled run will start the day", now.strftime("%H:%M"))
        return 0
    if not force and not demo and now > deadline:
        log.info("too late for today (%s) – exiting", now.strftime("%H:%M"))
        if D.session_info(day) is not None and prev.get("date") != day.isoformat():
            # report the missed morning once (dashboard + Telegram) instead of exiting silently
            st = StatusBoard(store, day, "morning")
            st.warn(f"ריצת הבוקר התחילה רק ב-{now.strftime('%H:%M')} שעון ניו יורק, אחרי הדדליין של "
                    f"{cfg['schedule']['hard_deadline']}. בדרך כלל זה עיכוב של התזמון ב-GitHub; הטריגר החיצוני מונע את זה.")
            st.finish("missed", "אין המלצות היום: הריצה התחילה מאוחר מדי")
            report.send_telegram(f"⚠️ סוכן הבורסה: ריצת הבוקר של {day.isoformat()} התחילה רק ב-{now.strftime('%H:%M')} "
                                 f"שעון ניו יורק, אחרי הדדליין, ולכן אין המלצות היום. בדוק את הטריגר החיצוני (setup_trigger.bat).")
        return 0

    provider = make_provider(cfg, demo, demo_end=day)
    status = StatusBoard(store, day, "morning", clock=clock)
    status.start("wake")
    sess = D.session_info(day)
    if sess is None:
        status.done("wake", "השוק סגור היום")
        store.write({"latest.json": {"date": day.isoformat(), "stage": "closed", "picks": [], "watchlist": [],
                                     "columns": report.columns_meta()}}, "closed")
        status.finish("closed", "אין מסחר היום")
        return 0
    status.done("wake", f"יום מסחר. פתיחה 09:30, סגירה {sess['close'].strftime('%H:%M')}. "
                f"דדליין להמלצות {cfg['schedule']['hard_deadline']}")
    if clock is None:
        sleep_until(hhmm(day, cfg["schedule"]["prep_start"]))
    else:
        clock.advance_to(hhmm(day, cfg["schedule"]["prep_start"]))

    ctx = Context(cfg, provider, store)
    run = MorningRun(ctx, day, status=status, clock=clock, mode="live")
    box: dict = {"sl": None, "result": None}

    def pipeline():
        """Everything up to the analysis. Runs in a worker thread so a hanging data source
        can never hold the recommendations past the deadline (see the watchdog below)."""
        try:
            run.prepare()
            from .features import stats_as_of
            st = stats_as_of(ctx.dfeat, day)
            f = cfg["filters"]
            syms = list(st[(st["avg_vol20"] >= f["min_avg_volume_20d"] * 0.5)
                           & st["prev_close"].between(f["min_price"] * 0.5, f["max_price"] * 1.5)].index)
            collector = D.PremarketCollector(provider, day, syms)
            box["collector"] = collector
            scans = cfg["schedule"]["scans"]
            for i, t in enumerate(scans):
                sid = f"scan{i + 1}"
                at = hhmm(day, t)
                final = i == len(scans) - 1
                if not final and (clock.now() if clock else now_ny()) > at + timedelta(minutes=10):
                    run.st("skip", sid, "דולג (הריצה התחילה מאוחר)")
                    continue
                sleep_until(at, clock)
                if run.urgent() and not final:
                    run.st("skip", sid, "דולג: קרוב לדדליין")
                    continue
                if i == 0:
                    run.st("start", "regime")
                sl = run.scan(sid, collector, max(at, clock.now() if clock else now_ny()))
                box["sl"] = sl
                run.st("done", "regime", f"{run.regime.get('regime')} · QQQ {run.regime.get('qqq_gap_pct') or 0:+.2f}% · "
                       f"VIX {run.regime.get('vix') or '-'}")
                if not final and not run.cancelled:
                    from .report import clean_row
                    pre = [clean_row(dict(r, symbol=s)) for s, r in sl.iterrows()]
                    store.write({"latest.json": run.doc({"watchlist": pre}, f"preliminary_{sid}")}, f"watchlist {sid}")
                if clock:
                    clock.tick(40)
            sl = box["sl"]
            if sl is not None and len(sl):
                box["result"] = run.analyze(sl, collector)
            else:
                for sid in ("catalyst", "history", "quote", "score", "plan", "mc", "risk"):
                    run.st("skip", sid, "אין מניות ברשימה הקצרה")
                box["result"] = {"picks": [], "watchlist": []}
        except Exception as e:  # noqa: BLE001 - always publish something before the deadline
            log.exception("morning run failed")
            box["error"] = e

    worker = threading.Thread(target=pipeline, daemon=True)
    worker.start()
    if clock is not None:                     # demo / tests: virtual time, just wait
        worker.join()
    else:                                     # live: wait at most until the watchdog time
        while worker.is_alive() and now_ny() < run.urgent_at:
            worker.join(timeout=5)
    result = box.get("result")
    if result is None:
        # WATCHDOG: the full analysis is not done in time -> publish a fast analysis of the
        # latest short list (no external sources; takes seconds) so the list is out by the deadline
        run.cancelled = True
        run.partial = True
        err = box.get("error")
        status.warn((f"שגיאה: {type(err).__name__}: {err}. " if err else "")
                    + f"השעון המעורר הופעל ב-{now_ny().strftime('%H:%M') if clock is None else run.urgent_at.strftime('%H:%M')}: "
                    "מתפרסם ניתוח מהיר של הרשימה הקצרה האחרונה (בלי חדשות ובדיקת מחיר ב-Yahoo).")
        sl = box.get("sl")
        result = {"picks": [], "watchlist": []}
        if sl is not None and len(sl):
            try:
                result = run.analyze(sl, box.get("collector"), fast=True)
            except Exception as e:  # noqa: BLE001
                log.exception("fast analysis failed")
                status.warn(f"גם הניתוח המהיר נכשל: {type(e).__name__}: {e}")
        for stg in status.doc["stages"]:
            if stg["state"] in ("pending", "running") and stg["id"] != "publish":
                stg.update(state="skipped", detail=(stg["detail"] or "") + " · נעצר ע\"י השעון המעורר")
    # skill 13 - publish
    status.start("publish")
    doc = run.doc(result, "final")
    hist = f"history/{day.isoformat()}.json"
    store.write({"latest.json": doc, hist: doc}, f"recommendations {day}")
    sent = report.send_telegram(report.telegram_text(doc, dashboard_url(cfg)))
    on_time = (clock.now() if clock else now_ny()) <= hhmm(day, cfg["schedule"]["hard_deadline"])
    status.done("publish", f"{len(doc['picks'])} המלצות פורסמו ב-{(clock.now() if clock else now_ny()).strftime('%H:%M')}"
                f"{'' if on_time else ' (אחרי הדדליין!)'} · טלגרם: {'נשלח' if sent else 'לא נשלח'}")
    overall = "partial" if (run.partial or not on_time) else "done"
    status.finish(overall, "הסתיים" if overall == "done" else "הסתיים עם אזהרות")
    return 0


# ================================================================ journal
# what the journal keeps from each morning plan (everything the recommendation said)
PLAN_KEYS = ["rank", "name", "sector", "entry", "target", "stop", "p_target", "p_stop", "p_trigger", "ev_r",
             "profit_per_share", "shares", "position_cost", "est_loss", "profit_at_target", "gap_pct", "score",
             "catalyst_type", "atr_pct", "pm_vol_pct_avg", "last_price"]


def verdict(out: dict) -> str:
    """Was the forecast right? A recommendation predicts: the entry triggers and the trade ends in profit."""
    res, r = out.get("result"), out.get("r") or 0
    if not out.get("triggered"):
        return "לא הופעלה – אין עסקה"
    if res == "target":
        return "נכונה – הגיעה ליעד"
    if res == "stop":
        return "שגויה – נעצרה בסטופ"
    return "נכונה חלקית – רווח בסגירה" if r > 0 else "שגויה – הפסד בסגירה"


def _evaluate(provider, cfg, day, items):
    """Real outcome of each plan (entry/stop/target) on `day`."""
    if not items:
        return []
    syms = sorted({p["symbol"] for p in items})
    bars = provider.minute_bars(syms, hhmm(day, "09:30"), _window_end(cfg, day))
    until = hhmm(day, cfg["schedule"].get("entry_valid_until", "10:30"))
    rows = []
    for p in items:
        if not p.get("entry") or not p.get("stop") or not p.get("target"):
            continue
        out = simulate_outcome(bars[bars["symbol"] == p["symbol"]], p["entry"], p["stop"], p["target"],
                               p.get("atr_pct") or 3, entry_until=until)
        out.pop("path", None)
        out["pnl_usd"] = round(out["r"] * (p.get("est_loss") or 0), 2) if out["triggered"] else 0.0
        p["outcome"] = out
        info = {k: p.get(k) for k in PLAN_KEYS}
        rows.append({"date": day.isoformat(), "symbol": p["symbol"], **info, "skip_reason": p.get("skip_reason"),
                     **out, "verdict": verdict(out)})
    return rows


def journal(cfg, day: date | None = None, demo=False):
    """Every evening: what really happened to the morning's picks, and (for learning) to the stocks that were
    checked but not recommended. Days with 0 picks are recorded too, and missed days are filled in."""
    today = now_ny().date()
    store = Store(cfg, mode="local" if demo else None)
    provider = make_provider(cfg, demo, demo_end=day or today)
    j = store.read("journal.json") or {"rows": []}
    j.setdefault("rows", []), j.setdefault("watch_rows", []), j.setdefault("days", [])
    done = {d["date"] for d in j["days"]} | {r["date"] for r in j["rows"]}
    done -= {r["date"] for r in j["rows"] if "entry" not in r}     # older rows without the full plan: rebuild them
    if day:
        todo = [day]
    else:
        todo = [d for d in D.previous_sessions(today + timedelta(days=1), 30)
                if d.isoformat() not in done and (d < today or now_ny() >= _window_end(cfg, d))]
    files, msgs = {}, []
    for d in sorted(todo):
        doc = store.read(f"history/{d.isoformat()}.json")
        if not doc:
            continue
        picks, watch = doc.get("picks") or [], doc.get("watchlist") or []
        try:
            rows = _evaluate(provider, cfg, d, picks)
            wrows = _evaluate(provider, cfg, d, watch)
        except Exception as e:  # noqa: BLE001 - one bad day must not stop the rest
            log.exception("journal %s failed", d)
            continue
        ds = d.isoformat()
        # parallel trial: the shadow model's picks, evaluated with the same plans
        sh = doc.get("shadow") or {}
        by_sym = {r["symbol"]: r for r in wrows + rows}
        risk_usd = cfg["budget"]["total_usd"] * cfg["budget"]["risk_per_trade_pct"] / 100
        srows = [dict(by_sym[s], official=s in {p["symbol"] for p in picks},
                      pnl_usd=round(by_sym[s]["r"] * risk_usd, 2) if by_sym[s]["triggered"] else 0.0)
                 for s in sh.get("picks") or [] if s in by_sym]
        j.setdefault("shadow_rows", [])
        j["shadow_rows"] = [r for r in j["shadow_rows"] if r["date"] != ds] + srows
        j["rows"] = [r for r in j["rows"] if r["date"] != ds] + rows
        j["watch_rows"] = [r for r in j["watch_rows"] if r["date"] != ds] + wrows
        wt = [r for r in wrows if r["triggered"]]
        j["days"] = [x for x in j["days"] if x["date"] != ds] + [{
            "date": ds, "picks": len(picks), "watchlist": len(watch), "partial": bool(doc.get("partial")),
            "published": doc.get("generated_at"), "pnl_usd": round(sum(r["pnl_usd"] for r in rows), 2),
            "watch_triggered": len(wt), "watch_avg_r": round(sum(r["r"] for r in wt) / len(wt), 3) if wt else None,
            "shadow_enabled": bool(sh.get("enabled")), "shadow_picks": len(srows),
            "shadow_r": round(sum(r["r"] for r in srows), 3), "official_r": round(sum(r["r"] for r in rows), 3)}]
        files[f"history/{ds}.json"] = doc
        latest = store.read("latest.json")
        if latest and latest.get("date") == ds:
            files["latest.json"] = doc
        txt = [f"<b>📊 סיכום יום {ds}</b>"]
        if not rows:
            txt.append("לא היו המלצות היום.")
        for r in rows:
            txt.append("{}: {} ({:+.2f}R, ${:+,.0f})".format(r["symbol"], r["result"], r["r"], r["pnl_usd"])
                       if r["triggered"] else "{}: לא הופעלה".format(r["symbol"]))
        if sh.get("enabled"):
            txt.append("🧪 ניסוי מקביל: " + (", ".join("{} {:+.2f}R".format(r["symbol"], r["r"]) for r in srows) or "לא בחר מניות"))
        if wt:
            txt.append("מניות שנבדקו ולא הומלצו: {} הופעלו, ממוצע {:+.2f}R".format(
                len(wt), sum(r["r"] for r in wt) / len(wt)))
        msgs.append("\n".join(txt))
    if not files:
        log.info("journal: nothing new to evaluate")
        return 0
    j["days"].sort(key=lambda x: x["date"])
    trig = [r for r in j["rows"] if r["triggered"]]
    j["summary"] = {"days": len(j["days"]), "days_with_picks": sum(1 for x in j["days"] if x["picks"]),
                    "picks": len(j["rows"]), "triggered": len(trig),
                    "wins": sum(r["result"] == "target" for r in trig),
                    "avg_r": round(sum(r["r"] for r in trig) / len(trig), 3) if trig else None,
                    "pnl_usd": round(sum(r.get("pnl_usd") or 0 for r in j["rows"]), 2)}
    def _cmp(rs, days):
        t = [r for r in rs if r["triggered"]]
        return {"days": days, "picks": len(rs), "triggered": len(t), "wins": sum(r["result"] == "target" for r in t),
                "exp_r": round(sum(r["r"] for r in rs) / len(rs), 3) if rs else None, "total_r": round(sum(r["r"] for r in rs), 2)}
    sdays = {x["date"] for x in j["days"] if x.get("shadow_enabled")}
    j["shadow_summary"] = {"since": min(sdays) if sdays else None,
                           "official": _cmp([r for r in j["rows"] if r["date"] in sdays], len(sdays)),
                           "shadow": _cmp([r for r in j.get("shadow_rows", []) if r["date"] in sdays], len(sdays))}
    j["updated"] = now_ny().isoformat(timespec="seconds")
    files["journal.json"] = j
    store.write(files, "journal " + ", ".join(sorted(k[8:18] for k in files if k.startswith("history/"))))
    for m in msgs:
        report.send_telegram(m)
    return 0


# =============================================================== backtest
BT_STAGES = [("prep", "הכנת נתונים: רשימה, היסטוריה, ספרייה", 14)] + \
            [(f"day{i}", f"יום {i}", 14) for i in range(1, 11)] + [("summary", "סיכום", 14)]


def backtest(cfg, demo=False, end: date | None = None, ndays: int | None = None, bootstrap=False):
    ndays = ndays or cfg["backtest"]["days"]
    today = now_ny().date()
    store = Store(cfg, mode="local" if demo else None)
    end = end or today
    days = D.previous_sessions(end, ndays) if end == today else D.previous_sessions(end + timedelta(days=1), ndays)
    provider = make_provider(cfg, demo, demo_end=today)
    stages = BT_STAGES[:1] + BT_STAGES[1:1 + len(days)] + BT_STAGES[-1:]
    status = StatusBoard(_SubStore(store, "backtest_status.json"), today, "backtest", stages=stages)
    ctx = Context(cfg, provider, store)
    status.start("prep")
    try:
        # history and library are built up to today; each test day only uses data from before it
        first = MorningRun(ctx, today, status=None, mode="backtest")
        first.prepare()
        status.done("prep", f"{len(ctx.universe):,} מניות; ספרייה: {0 if ctx.lib is None else len(ctx.lib):,} בקרי פער")
    except Exception as e:  # noqa: BLE001
        status.fail("prep", e)
        status.finish("failed", str(e))
        return 1
    from .features import stats_as_of
    out_days = []
    for i, d in enumerate(days, 1):
        sid = f"day{i}"
        status.start(sid, d.isoformat())
        try:
            clock = SimClock(hhmm(d, cfg["schedule"]["scans"][-1]))
            run = MorningRun(ctx, d, status=None, clock=clock, mode="backtest")
            run.model.fit(ctx.lib, d)
            st = stats_as_of(ctx.dfeat, d)
            f = cfg["filters"]
            syms = list(st[(st["avg_vol20"] >= f["min_avg_volume_20d"] * 0.5)
                           & st["prev_close"].between(f["min_price"] * 0.5, f["max_price"] * 1.5)].index)
            col = D.PremarketCollector(provider, d, syms)
            sl = run.scan("x", col, clock.now())
            res = run.analyze(sl, col) if len(sl) else {"picks": [], "watchlist": [], "raw_picks": []}
            picks = res["picks"]
            if picks:
                bars = provider.minute_bars([p["symbol"] for p in picks], hhmm(d, "09:30"), _window_end(cfg, d))
                for p in picks:
                    o = simulate_outcome(bars[bars["symbol"] == p["symbol"]], p["entry"], p["stop"], p["target"],
                                         p.get("atr_pct") or 3,
                                         entry_until=hhmm(d, cfg["schedule"].get("entry_valid_until", "10:30")))
                    o.pop("path", None)
                    o["pnl_usd"] = round(o["r"] * (p.get("est_loss") or 0), 2) if o["triggered"] else 0.0
                    p["outcome"] = o
            trig = [p for p in picks if p["outcome"]["triggered"]] if picks else []
            out_days.append({"date": d.isoformat(), "regime": run.regime, "picks": picks,
                             "shortlist": len(sl), "model_n": run.model.n})
            status.done(sid, f"{d}: {len(picks)} המלצות, {len(trig)} הופעלו, "
                        f"P&L ${sum(p['outcome']['pnl_usd'] for p in picks):+,.0f}")
        except Exception as e:  # noqa: BLE001
            log.exception("backtest day failed")
            status.fail(sid, e)
            out_days.append({"date": d.isoformat(), "error": str(e), "picks": []})
    allp = [p for dd in out_days for p in dd["picks"]]
    trig = [p for p in allp if p["outcome"]["triggered"]]
    wins = [p for p in trig if p["outcome"]["result"] == "target"]
    brier = None
    if trig:
        brier = round(sum((p["p_target"] / 100 - (p["outcome"]["result"] == "target")) ** 2 for p in trig) / len(trig), 3)
    summary = {
        "days": len(days), "from": days[0].isoformat(), "to": days[-1].isoformat(), "picks": len(allp),
        "triggered": len(trig), "wins": len(wins), "stops": sum(p["outcome"]["result"] == "stop" for p in trig),
        "win_rate": round(len(wins) / len(trig) * 100, 1) if trig else None,
        "avg_predicted_p_target": round(sum(p["p_target"] for p in trig) / len(trig), 1) if trig else None,
        "avg_r": round(sum(p["outcome"]["r"] for p in trig) / len(trig), 3) if trig else None,
        "total_pnl_usd": round(sum(p["outcome"]["pnl_usd"] for p in allp), 2), "brier": brier,
        "note": "5 ימי מסחר הם מדגם קטן מאוד: התוצאה בודקת שהסוכן עובד מקצה לקצה, ולא מוכיחה יתרון סטטיסטי.",
    }
    doc = {"generated_at": now_ny().isoformat(timespec="seconds"), "summary": summary, "days": out_days,
           "columns": report.columns_meta(), "provider": provider.name}
    store.write({"backtest.json": doc}, "backtest")
    status.done("summary", f"{summary['picks']} המלצות, {summary['triggered']} הופעלו, {summary['wins']} הגיעו ליעד, "
                f"P&L ${summary['total_pnl_usd']:+,.0f}")
    status.finish("done", "הבקטסט הסתיים")
    report.send_telegram(f"<b>🧪 בקטסט {summary['from']} – {summary['to']}</b>\n"
                         f"{summary['picks']} המלצות · {summary['triggered']} הופעלו · {summary['wins']} ביעד · "
                         f"{summary['stops']} בסטופ\nP&L ${summary['total_pnl_usd']:+,.0f}\n{summary['note']}")
    return 0


class _SubStore:
    """Writes status under another file name (so the back-test does not overwrite the morning status)."""

    def __init__(self, store, name):
        self.s, self.name = store, name

    def write(self, files, msg=""):
        self.s.write({self.name if k == "status.json" else k: v for k, v in files.items()}, msg)


# ================================================================== CLI
def main(argv=None):
    setup_logging()
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["morning", "journal", "backtest", "bootstrap", "fullbacktest", "sweep", "modelstudy", "demo"])
    ap.add_argument("--demo", action="store_true", help="synthetic data, no network")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--date", help="YYYY-MM-DD (journal) / last day (backtest)")
    ap.add_argument("--days", type=int)
    ap.add_argument("--start", help="YYYY-MM-DD first day of the full back-test (default: 2 years back)")
    ap.add_argument("--budget", type=int, default=320, help="minutes before the full back-test pauses itself")
    a = ap.parse_args(argv)
    cfg = load_config()
    d = date.fromisoformat(a.date) if a.date else None
    if a.cmd == "morning":
        return morning(cfg, demo=a.demo, force=a.force)
    if a.cmd == "journal":
        return journal(cfg, d, demo=a.demo)
    if a.cmd == "backtest":
        return backtest(cfg, demo=a.demo, end=d, ndays=a.days)
    if a.cmd == "bootstrap":
        return backtest(cfg, demo=a.demo, end=d, ndays=a.days, bootstrap=True)
    if a.cmd == "fullbacktest":
        from .fullbt import run_full
        st = date.fromisoformat(a.start) if a.start else None
        return run_full(cfg, Store(cfg, mode="local" if a.demo else None), make_provider(cfg, a.demo, demo_end=now_ny().date()),
                        start=st, end=d, budget_min=a.budget, pause_live=not a.demo)
    if a.cmd == "modelstudy":
        from .modelstudy import run_study
        return run_study(cfg, Store(cfg, mode="local" if a.demo else None))
    if a.cmd == "sweep":
        from .sweep import run_sweep
        run_sweep(cfg, Store(cfg, mode="local" if a.demo else None), make_provider(cfg, a.demo, demo_end=now_ny().date()))
        return 0
    if a.cmd == "demo":
        cfg["data"]["library_days"] = 120
        morning(cfg, demo=True, force=True)
        journal(cfg, demo=True)
        return backtest(cfg, demo=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
