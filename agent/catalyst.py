"""Skill 5: catalysts from SEC filings and news.

Uses the free Gemini API when GEMINI_API_KEY is set; otherwise (or on any
error) a keyword classifier. Dilution (offerings, ATM, S-3/424B, reverse split)
is always flagged by rules as well, because it is the most common trap.
"""
from __future__ import annotations

import json
import os
import re

import requests

from .util import log, secret

POSITIVE = [
    (r"\b(fda|approval|approved|clearance|breakthrough designation)\b", "FDA/רגולציה", 8),
    (r"\b(acquire[sd]?|acquisition|merger|to be acquired|buyout|takeover|tender offer)\b", "מיזוג/רכישה", 8),
    (r"\b(raises?|raised|boosts?) (its )?(guidance|outlook|forecast)\b", "העלאת תחזית", 8),
    (r"\b(record|beats?|tops?|exceeds?)\b.*\b(revenue|earnings|estimates|quarter)\b", "דוח חזק", 7),
    (r"\b(positive|statistically significant|met primary endpoint|topline)\b", "תוצאות ניסוי", 7),
    (r"\b(contract|award(ed)?|order|partnership|collaboration|agreement|deal)\b", "חוזה/שותפות", 6),
    (r"\b(upgrade[sd]?|price target raised|initiates? .* buy)\b", "העלאת המלצה", 5),
    (r"\b(results|earnings|quarter|revenue)\b", "דוח רבעוני", 4),
]
DILUTION = re.compile(r"\b(offering|priced|registered direct|private placement|at[- ]the[- ]market|"
                      r"atm program|warrants?|reverse (stock )?split|shelf|dilut\w*)\b", re.I)
NEGATIVE = re.compile(r"\b(delist\w*|going concern|lowers? (guidance|outlook)|miss(es|ed)?|downgrade[sd]?|"
                      r"investigation|recall|halt(ed)?)\b", re.I)
DILUTION_FORMS = {"S-1", "S-1/A", "S-3", "S-3/A", "F-1", "F-3", "424B1", "424B2", "424B3", "424B4", "424B5"}


def rule_classify(filings: list[dict], news: list[dict]) -> dict:
    texts = [n["title"] for n in news] + [f"{f['form']} {f.get('title', '')}" for f in filings]
    blob = " | ".join(texts)
    dil_forms = [f["form"] for f in filings if f["form"] in DILUTION_FORMS]
    dilution = bool(dil_forms) or bool(DILUTION.search(blob))
    best = ("ללא קטליזטור", 0, None)
    for txt in texts:
        for pat, typ, sc in POSITIVE:
            if re.search(pat, txt, re.I) and sc > best[1]:
                best = (typ, sc, txt)
    if any("2.02" in str(f.get("items", "")) for f in filings) and best[1] < 6:
        best = ("דוח רבעוני (8-K 2.02)", 6, next(f["title"] for f in filings if "2.02" in str(f.get("items", ""))))
    typ, score, head = best
    if texts and score == 0:
        typ, score, head = "חדשות כלליות", 2, texts[0]
    if NEGATIVE.search(blob):
        score = max(score - 3, 0)
    if dilution:
        typ, score = "דילול/הנפקה", 1
        head = head or ", ".join(dil_forms) or next((t for t in texts if DILUTION.search(t)), None)
    return {"catalyst_type": typ, "catalyst_score": score, "catalyst_headline": head,
            "dilution_flag": dilution, "catalyst_source": "rules"}


def gemini_classify(items: dict[str, dict], model: str) -> dict[str, dict]:
    key = secret("GEMINI_API_KEY")
    if not key or not items:
        return {}
    lines = []
    for sym, it in items.items():
        heads = [n["title"] for n in it["news"]][:6] + [f"{f['form']}: {f.get('title', '')}" for f in it["filings"]][:6]
        lines.append(f"{sym}: " + " || ".join(heads) if heads else f"{sym}: (no news)")
    prompt = (
        "You classify pre-market catalysts for US stocks that are gapping up. For each symbol return JSON "
        "{symbol, type (short Hebrew label), score (0-10, how strong and fresh the bullish catalyst is), "
        "dilution (true if an offering/ATM/warrants/reverse split/shelf is involved), summary_he (max 15 Hebrew words)}. "
        "Return a JSON array only.\n\n" + "\n".join(lines))
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
    try:
        r = requests.post(url, json={"contents": [{"parts": [{"text": prompt}]}],
                                     "generationConfig": {"responseMimeType": "application/json",
                                                          "temperature": 0}}, timeout=60)
        r.raise_for_status()
        txt = r.json()["candidates"][0]["content"]["parts"][0]["text"]
        arr = json.loads(txt)
        return {a["symbol"]: a for a in arr if isinstance(a, dict) and "symbol" in a}
    except Exception as e:  # noqa: BLE001
        log.warning("Gemini failed, using rules: %s", e)
        return {}


def analyze(provider, symbols, since, until, model_name, deadline=None) -> dict[str, dict]:
    from .util import now_ny
    raw, out = {}, {}
    for s in symbols:
        if deadline is not None and now_ny() >= deadline:
            log.warning("catalysts: stopped at the deadline")
            break
        try:
            filings = provider.filings(s, since, until)
        except Exception as e:  # noqa: BLE001
            log.warning("filings %s: %s", s, e)
            filings = []
        try:
            news = provider.news(s, since, until)
        except Exception as e:  # noqa: BLE001
            log.warning("news %s: %s", s, e)
            news = []
        raw[s] = {"filings": filings, "news": news}
        res = rule_classify(filings, news)
        times = sorted([x["time"] for x in filings + news])
        res["catalyst_time"] = times[-1] if times else None
        res["news_count"] = len(news)
        res["filings_forms"] = ", ".join(sorted({f["form"] for f in filings})) or None
        out[s] = res
    llm = gemini_classify(raw, model_name) if (deadline is None or now_ny() < deadline) else {}
    for s, a in llm.items():
        if s in out:
            o = out[s]
            o["catalyst_type"] = a.get("type") or o["catalyst_type"]
            o["catalyst_score"] = int(a.get("score", o["catalyst_score"]))
            o["dilution_flag"] = bool(a.get("dilution")) or o["dilution_flag"]
            if a.get("summary_he"):
                o["catalyst_headline"] = a["summary_he"]
            if o["dilution_flag"]:
                o["catalyst_score"] = min(o["catalyst_score"], 1)
            o["catalyst_source"] = "gemini"
    return out
