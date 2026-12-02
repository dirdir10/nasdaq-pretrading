"""Skill 13: the recommendation table (column order) and the Telegram message."""
from __future__ import annotations

import html
import os

import requests

from .util import fnum, log, secret

# (key, Hebrew label, skill number, format)  — the first 12 are the required leading fields
COLUMNS = [
    ("symbol", "סימול", 0, "text"),
    ("name", "שם החברה", 2, "text"),
    ("sector", "סקטור", 2, "text"),
    ("entry", "מחיר כניסה", 10, "usd"),
    ("target", "מחיר יעד", 10, "usd"),
    ("stop", "Stop loss", 10, "usd"),
    ("p_target", "% הגעה ליעד (מונטה קרלו)", 11, "pct"),
    ("p_stop", "% הגעה ל-Stop/LIMIT (מונטה קרלו)", 11, "pct"),
    ("profit_per_share", "רווח למניה", 12, "usd"),
    ("shares", "כמות מניות לקנייה", 12, "int"),
    ("position_cost", "עלות פוזיציה", 12, "usd0"),
    ("est_loss", "הפסד משוער (בסטופ)", 12, "usd0"),
    # skill 1 - calendar
    ("session_close", "סגירת המסחר היום", 1, "text"),
    # skill 2 - universe / company
    ("industry", "תעשייה", 2, "text"),
    ("market_cap", "שווי שוק", 2, "big"),
    ("float_shares", "פלוט (מניות)", 2, "big"),
    ("avg_vol20", "מחזור יומי ממוצע 20 יום", 2, "big"),
    # skill 3 - pre-market data
    ("last_price", "מחיר טרום-מסחר (Alpaca)", 3, "usd"),
    ("prev_close", "סגירת אתמול", 3, "usd"),
    ("price_check", "מחיר עדכני (Yahoo)", 3, "usd"),
    ("spread_pct", "מרווח bid/ask %", 3, "pct2"),
    ("pm_volume", "נפח טרום-מסחר", 3, "big"),
    ("pm_dollar_vol", "מחזור טרום-מסחר $", 3, "big"),
    ("pm_vwap", "VWAP טרום-מסחר", 3, "usd"),
    ("pm_high", "שיא טרום-מסחר", 3, "usd"),
    ("pm_low", "שפל טרום-מסחר", 3, "usd"),
    # skill 4 - scanner
    ("gap_pct", "פער %", 4, "pct"),
    ("pm_vol_pct_avg", "נפח בוקר כ-% מהממוצע", 4, "pct"),
    ("scan_rank", "דירוג בסריקה", 4, "int"),
    # skill 5 - catalyst
    ("catalyst_type", "סוג קטליזטור", 5, "text"),
    ("catalyst_score", "ציון קטליזטור 0-10", 5, "num"),
    ("catalyst_headline", "כותרת", 5, "text"),
    ("catalyst_time", "זמן פרסום", 5, "time"),
    ("filings_forms", "דיווחי SEC", 5, "text"),
    ("dilution_flag", "סימן דילול", 5, "bool"),
    ("catalyst_source", "מקור הניתוח", 5, "text"),
    # skill 6 - history
    ("atr14", "ATR 14 יום", 6, "usd"),
    ("atr_pct", "ATR %", 6, "pct"),
    ("above_ma20", "מעל ממוצע 20", 6, "bool"),
    ("above_ma50", "מעל ממוצע 50", 6, "bool"),
    ("above_ma200", "מעל ממוצע 200", 6, "bool"),
    ("dist_52w_high_pct", "מרחק משיא 52 שבועות %", 6, "pct"),
    ("ret_5d_pct", "תשואה 5 ימים %", 6, "pct"),
    ("prev_high", "גבוה אתמול", 6, "usd"),
    ("n_gaps_2y", "ימי פער בשנתיים", 6, "int"),
    ("gap_cont_rate", "% המשך עלייה אחרי פער", 6, "pct"),
    ("gap_fill_rate", "% סגירת פער", 6, "pct"),
    ("avg_open_to_high_pct", "ממוצע פתיחה→שיא %", 6, "pct"),
    ("avg_open_to_low_pct", "ממוצע פתיחה→שפל %", 6, "pct"),
    ("short_vol_ratio", "יחס מכירות בחסר (FINRA)", 6, "pct_ratio"),
    ("short_pct_float", "שורט % מהפלוט", 6, "pct_ratio"),
    # skill 7 - pre-market structure
    ("above_vwap", "מעל VWAP", 7, "bool"),
    ("dist_from_pm_high_pct", "מרחק משיא הבוקר %", 7, "pct"),
    ("higher_lows", "שפלים עולים", 7, "bool"),
    ("vol_trend", "מגמת נפח (30 דק' אחרונות)", 7, "num"),
    ("mins_since_pm_high", "דקות מאז שיא הבוקר", 7, "int"),
    ("strength", "ציון מבנה 0-10", 7, "num"),
    # skill 8 - market regime
    ("qqq_gap_pct", "QQQ טרום-מסחר %", 8, "pct"),
    ("spy_gap_pct", "SPY טרום-מסחר %", 8, "pct"),
    ("vix", "VIX", 8, "num"),
    ("regime", "מצב שוק", 8, "text"),
    ("regime_mult", "מכפיל שוק", 8, "num"),
    # skill 9 - scoring
    ("p_model", "% הצלחה לפי המודל", 9, "pct"),
    ("score", "ציון כולל 0-100", 9, "num"),
    ("rank", "דירוג סופי", 9, "int"),
    # skill 10 - plan
    ("entry_trigger", "טריגר כניסה", 10, "text"),
    ("target2", "יעד 2", 10, "usd"),
    ("risk_per_share", "סיכון למניה (R)", 10, "usd"),
    ("risk_pct", "סיכון %", 10, "pct"),
    ("stop_basis", "בסיס הסטופ", 10, "text"),
    ("room_to_prev_high_r", "מרחק לגבוה אתמול (R)", 10, "num"),
    ("valid_until", "תוקף הכניסה", 10, "text"),
    ("cancel_if", "ביטול אם", 10, "text"),
    # skill 11 - Monte Carlo
    ("p_trigger", "% שהכניסה תופעל", 11, "pct"),
    ("p_timeout", "% יציאה בזמן", 11, "pct"),
    ("ev_r", "תוחלת (R)", 11, "num"),
    ("p5_r", "אחוזון 5 (R)", 11, "num"),
    ("p95_r", "אחוזון 95 (R)", 11, "num"),
    ("neighbors_win_rate", "% הצלחה בבקרים דומים", 11, "pct"),
    ("mc_neighbors", "בקרים דומים בסימולציה", 11, "int"),
    ("mc_source", "מקור התשואות", 11, "text"),
    # skill 12 - risk
    ("risk_usd", "סיכון $", 12, "usd0"),
    ("profit_at_target", "רווח ביעד $", 12, "usd0"),
    ("pct_of_budget", "% מהתקציב", 12, "pct"),
]

SKILL_NAMES = {0: "", 1: "1 לוח מסחר", 2: "2 מניה וחברה", 3: "3 נתוני בוקר", 4: "4 סריקה", 5: "5 קטליזטור",
               6: "6 היסטוריה", 7: "7 מבנה בוקר", 8: "8 מצב שוק", 9: "9 דירוג", 10: "10 תוכנית",
               11: "11 מונטה קרלו", 12: "12 סיכון"}


def columns_meta():
    return [{"key": k, "label": lab, "skill": s, "group": SKILL_NAMES.get(s, ""), "fmt": fmt}
            for k, lab, s, fmt in COLUMNS]


def clean_row(d: dict) -> dict:
    out = {}
    for k, _, _, fmt in COLUMNS:
        v = d.get(k)
        if fmt in ("text", "time"):
            out[k] = None if v is None or (isinstance(v, float) and v != v) else str(v)
        elif fmt == "bool":
            out[k] = None if v is None or (isinstance(v, float) and v != v) else bool(v)
        elif fmt == "int":
            out[k] = None if fnum(v) is None else int(round(float(v)))
        else:
            out[k] = fnum(v, 4)
    for extra in ("outcome", "skip_reason"):
        if extra in d:
            out[extra] = d[extra]
    return out


def telegram_text(doc: dict, dashboard_url: str) -> str:
    e = html.escape
    lines = [f"<b>📈 המלצות טרום-מסחר {e(doc['date'])}</b>"]
    if doc.get("partial"):
        lines.append("⚠️ תוצאה חלקית (הזמן נגמר לפני כל הניתוחים)")
    reg = doc.get("regime") or {}
    if reg:
        lines.append(f"שוק: {e(str(reg.get('regime')))} | QQQ {reg.get('qqq_gap_pct') or 0:+.2f}%")
    picks = doc.get("picks") or []
    if not picks:
        lines.append("\nאין היום מניה שעומדת בכל הקריטריונים. אין המלצה.")
    for p in picks:
        lines.append(
            f"\n<b>{p['rank']}. {e(p['symbol'])}</b> – {e(str(p.get('name') or ''))} ({e(str(p.get('sector') or '-'))})\n"
            f"כניסה {p['entry']:.2f} | יעד {p['target']:.2f} | סטופ {p['stop']:.2f}\n"
            f"יעד {p['p_target']:.0f}% · סטופ {p['p_stop']:.0f}% · כניסה תופעל {p.get('p_trigger') or 0:.0f}%\n"
            f"{p['shares']} מניות · עלות ${p['position_cost']:,.0f} · הפסד אפשרי ${p['est_loss']:,.0f} · רווח ביעד ${p['profit_at_target']:,.0f}\n"
            f"קטליזטור: {e(str(p.get('catalyst_type') or '-'))}")
    sh = doc.get("shadow") or {}
    if sh.get("enabled"):
        lines.append("\n🧪 ניסוי מקביל (לא המלצה): " + (e(", ".join(sh.get("picks") or [])) or "לא בחר מניות"))
    lines.append(f"\n<a href=\"{e(dashboard_url)}\">לכל הנתונים בדשבורד</a>")
    lines.append("<i>כלי עזר בלבד, לא ייעוץ השקעות. כניסה רק אם המחיר שובר את מחיר הכניסה עד 10:30; "
                 "יציאה ביעד, בסטופ, או בסגירת המסחר.</i>")
    return "\n".join(lines)


def send_telegram(text: str) -> bool:
    tok, chat = secret("TELEGRAM_BOT_TOKEN"), secret("TELEGRAM_CHAT_ID")
    if not tok or not chat:
        log.info("Telegram not configured; message:\n%s", text)
        return False
    try:
        r = requests.post(f"https://api.telegram.org/bot{tok}/sendMessage",
                          json={"chat_id": chat, "text": text[:4000], "parse_mode": "HTML",
                                "disable_web_page_preview": True}, timeout=30)
        if r.status_code != 200:
            log.warning("Telegram %s: %s", r.status_code, r.text[:200])
        return r.status_code == 200
    except Exception as e:  # noqa: BLE001
        log.warning("Telegram failed: %s", e)
        return False
