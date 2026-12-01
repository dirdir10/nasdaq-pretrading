window.DEMO_DATA = {
 "latest.json": {
  "date": "2026-12-01",
  "stage": "final",
  "generated_at": "2026-12-01T09:07:00-05:00",
  "partial": false,
  "deadline": "2026-12-01T09:20:00-05:00",
  "data_cutoff": "2026-12-01T08:45:00-05:00",
  "regime": {
   "vix": 17.5,
   "qqq_gap_pct": -0.37,
   "spy_gap_pct": 0.19,
   "regime": "נייטרלי",
   "regime_mult": 1.0
  },
  "model": {
   "trained_on": 722,
   "auc": 0.6536830948595654,
   "base_rate": 0.26038781163434904
  },
  "budget": {
   "total_usd": 10000,
   "risk_per_trade_pct": 1.0,
   "max_position_pct": 25,
   "max_positions": 5,
   "daily_max_loss_r": 3
  },
  "columns": [
   {
    "key": "symbol",
    "label": "סימול",
    "skill": 0,
    "group": "",
    "fmt": "text"
   },
   {
    "key": "name",
    "label": "שם החברה",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "sector",
    "label": "סקטור",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "entry",
    "label": "מחיר כניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "target",
    "label": "מחיר יעד",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "stop",
    "label": "Stop loss",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "p_target",
    "label": "% הגעה ליעד (מונטה קרלו)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "p_stop",
    "label": "% הגעה ל-Stop/LIMIT (מונטה קרלו)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "profit_per_share",
    "label": "רווח למניה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd"
   },
   {
    "key": "shares",
    "label": "כמות מניות לקנייה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "int"
   },
   {
    "key": "position_cost",
    "label": "עלות פוזיציה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "est_loss",
    "label": "הפסד משוער (בסטופ)",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "session_close",
    "label": "סגירת המסחר היום",
    "skill": 1,
    "group": "1 לוח מסחר",
    "fmt": "text"
   },
   {
    "key": "industry",
    "label": "תעשייה",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "market_cap",
    "label": "שווי שוק",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "float_shares",
    "label": "פלוט (מניות)",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "avg_vol20",
    "label": "מחזור יומי ממוצע 20 יום",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "last_price",
    "label": "מחיר טרום-מסחר (Alpaca)",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "prev_close",
    "label": "סגירת אתמול",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "price_check",
    "label": "מחיר עדכני (Yahoo)",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "spread_pct",
    "label": "מרווח bid/ask %",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "pct2"
   },
   {
    "key": "pm_volume",
    "label": "נפח טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "big"
   },
   {
    "key": "pm_dollar_vol",
    "label": "מחזור טרום-מסחר $",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "big"
   },
   {
    "key": "pm_vwap",
    "label": "VWAP טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "pm_high",
    "label": "שיא טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "pm_low",
    "label": "שפל טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "gap_pct",
    "label": "פער %",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "pct"
   },
   {
    "key": "pm_vol_pct_avg",
    "label": "נפח בוקר כ-% מהממוצע",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "pct"
   },
   {
    "key": "scan_rank",
    "label": "דירוג בסריקה",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "int"
   },
   {
    "key": "catalyst_type",
    "label": "סוג קטליזטור",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "catalyst_score",
    "label": "ציון קטליזטור 0-10",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "num"
   },
   {
    "key": "catalyst_headline",
    "label": "כותרת",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "catalyst_time",
    "label": "זמן פרסום",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "time"
   },
   {
    "key": "filings_forms",
    "label": "דיווחי SEC",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "dilution_flag",
    "label": "סימן דילול",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "bool"
   },
   {
    "key": "catalyst_source",
    "label": "מקור הניתוח",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "atr14",
    "label": "ATR 14 יום",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "usd"
   },
   {
    "key": "atr_pct",
    "label": "ATR %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "above_ma20",
    "label": "מעל ממוצע 20",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "above_ma50",
    "label": "מעל ממוצע 50",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "above_ma200",
    "label": "מעל ממוצע 200",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "dist_52w_high_pct",
    "label": "מרחק משיא 52 שבועות %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "ret_5d_pct",
    "label": "תשואה 5 ימים %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "prev_high",
    "label": "גבוה אתמול",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "usd"
   },
   {
    "key": "n_gaps_2y",
    "label": "ימי פער בשנתיים",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "int"
   },
   {
    "key": "gap_cont_rate",
    "label": "% המשך עלייה אחרי פער",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "gap_fill_rate",
    "label": "% סגירת פער",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "avg_open_to_high_pct",
    "label": "ממוצע פתיחה→שיא %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "avg_open_to_low_pct",
    "label": "ממוצע פתיחה→שפל %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "short_vol_ratio",
    "label": "יחס מכירות בחסר (FINRA)",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct_ratio"
   },
   {
    "key": "short_pct_float",
    "label": "שורט % מהפלוט",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct_ratio"
   },
   {
    "key": "above_vwap",
    "label": "מעל VWAP",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "bool"
   },
   {
    "key": "dist_from_pm_high_pct",
    "label": "מרחק משיא הבוקר %",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "pct"
   },
   {
    "key": "higher_lows",
    "label": "שפלים עולים",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "bool"
   },
   {
    "key": "vol_trend",
    "label": "מגמת נפח (30 דק' אחרונות)",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "num"
   },
   {
    "key": "mins_since_pm_high",
    "label": "דקות מאז שיא הבוקר",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "int"
   },
   {
    "key": "strength",
    "label": "ציון מבנה 0-10",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "num"
   },
   {
    "key": "qqq_gap_pct",
    "label": "QQQ טרום-מסחר %",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "pct"
   },
   {
    "key": "spy_gap_pct",
    "label": "SPY טרום-מסחר %",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "pct"
   },
   {
    "key": "vix",
    "label": "VIX",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "num"
   },
   {
    "key": "regime",
    "label": "מצב שוק",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "text"
   },
   {
    "key": "regime_mult",
    "label": "מכפיל שוק",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "num"
   },
   {
    "key": "p_model",
    "label": "% הצלחה לפי המודל",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "pct"
   },
   {
    "key": "score",
    "label": "ציון כולל 0-100",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "num"
   },
   {
    "key": "rank",
    "label": "דירוג סופי",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "int"
   },
   {
    "key": "entry_trigger",
    "label": "טריגר כניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "target2",
    "label": "יעד 2",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "risk_per_share",
    "label": "סיכון למניה (R)",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "risk_pct",
    "label": "סיכון %",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "pct"
   },
   {
    "key": "stop_basis",
    "label": "בסיס הסטופ",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "room_to_prev_high_r",
    "label": "מרחק לגבוה אתמול (R)",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "num"
   },
   {
    "key": "valid_until",
    "label": "תוקף הכניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "cancel_if",
    "label": "ביטול אם",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "p_trigger",
    "label": "% שהכניסה תופעל",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "p_timeout",
    "label": "% יציאה בזמן",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "ev_r",
    "label": "תוחלת (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "p5_r",
    "label": "אחוזון 5 (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "p95_r",
    "label": "אחוזון 95 (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "neighbors_win_rate",
    "label": "% הצלחה בבקרים דומים",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "mc_neighbors",
    "label": "בקרים דומים בסימולציה",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "int"
   },
   {
    "key": "mc_source",
    "label": "מקור התשואות",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "text"
   },
   {
    "key": "risk_usd",
    "label": "סיכון $",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "profit_at_target",
    "label": "רווח ביעד $",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "pct_of_budget",
    "label": "% מהתקציב",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "pct"
   }
  ],
  "picks": [
   {
    "symbol": "DBK",
    "name": "Demo Corp DBK Inc.",
    "sector": "Technology",
    "entry": 49.33,
    "target": 55.06,
    "stop": 47.42,
    "p_target": 20.1,
    "p_stop": 57.2,
    "profit_per_share": 5.73,
    "shares": 50,
    "position_cost": 2466.5,
    "est_loss": 95.5,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 46475390721.6362,
    "float_shares": 179186775.173,
    "avg_vol20": 8012453.2391,
    "last_price": 48.8666,
    "prev_close": 45.5339,
    "price_check": 48.8602,
    "spread_pct": 0.2,
    "pm_volume": 1715714.0,
    "pm_dollar_vol": 80917596.3659,
    "pm_vwap": 47.1626,
    "pm_high": 49.233,
    "pm_low": 45.1231,
    "gap_pct": 7.3192,
    "pm_vol_pct_avg": 21.4131,
    "scan_rank": 1,
    "catalyst_type": "FDA/רגולציה",
    "catalyst_score": 8.0,
    "catalyst_headline": "DBK announces FDA approval",
    "catalyst_time": "2026-11-30T16:00:00-05:00",
    "filings_forms": null,
    "dilution_flag": false,
    "catalyst_source": "rules",
    "atr14": 3.8187,
    "atr_pct": 8.3866,
    "above_ma20": true,
    "above_ma50": true,
    "above_ma200": true,
    "dist_52w_high_pct": 9.2473,
    "ret_5d_pct": 22.9536,
    "prev_high": 47.5039,
    "n_gaps_2y": 45,
    "gap_cont_rate": 31.1111,
    "gap_fill_rate": 31.1111,
    "avg_open_to_high_pct": 3.728,
    "avg_open_to_low_pct": -4.8186,
    "short_vol_ratio": 0.242,
    "short_pct_float": 0.1791,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.7497,
    "higher_lows": true,
    "vol_trend": 0.8952,
    "mins_since_pm_high": 20,
    "strength": 8.5,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 20.0542,
    "score": 41.4,
    "rank": 1,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 56.97,
    "risk_per_share": 1.9094,
    "risk_pct": 3.87,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-47.16 (VWAP)",
    "p_trigger": 90.0,
    "p_timeout": 22.7,
    "ev_r": 0.222,
    "p5_r": -1.03,
    "p95_r": 2.97,
    "neighbors_win_rate": 31.1111,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": 95.5,
    "profit_at_target": 286.5,
    "pct_of_budget": 24.7
   },
   {
    "symbol": "DCZ",
    "name": "Demo Corp DCZ Inc.",
    "sector": "Consumer Cyclical",
    "entry": 66.47,
    "target": 73.11,
    "stop": 64.26,
    "p_target": 20.3,
    "p_stop": 56.2,
    "profit_per_share": 6.64,
    "shares": 37,
    "position_cost": 2459.39,
    "est_loss": 81.77,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 36393488276.4865,
    "float_shares": 97309193.4492,
    "avg_vol20": 790273.476,
    "last_price": 65.506,
    "prev_close": 59.5771,
    "price_check": 66.3405,
    "spread_pct": 0.2,
    "pm_volume": 121770.0,
    "pm_dollar_vol": 7638924.0657,
    "pm_vwap": 62.7324,
    "pm_high": 66.3405,
    "pm_low": 59.408,
    "gap_pct": 9.9517,
    "pm_vol_pct_avg": 15.4086,
    "scan_rank": 2,
    "catalyst_type": "ללא קטליזטור",
    "catalyst_score": 0.0,
    "catalyst_headline": null,
    "catalyst_time": null,
    "filings_forms": null,
    "dilution_flag": false,
    "catalyst_source": "rules",
    "atr14": 4.4271,
    "atr_pct": 7.4308,
    "above_ma20": true,
    "above_ma50": true,
    "above_ma200": true,
    "dist_52w_high_pct": 1.0596,
    "ret_5d_pct": 9.5246,
    "prev_high": 60.1625,
    "n_gaps_2y": 27,
    "gap_cont_rate": 51.8519,
    "gap_fill_rate": 25.9259,
    "avg_open_to_high_pct": 4.5366,
    "avg_open_to_low_pct": -3.7824,
    "short_vol_ratio": 0.386,
    "short_pct_float": 0.0642,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.1907,
    "higher_lows": true,
    "vol_trend": 0.8829,
    "mins_since_pm_high": 20,
    "strength": 8.5,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 26.663,
    "score": 33.2,
    "rank": 2,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 75.33,
    "risk_per_share": 2.2135,
    "risk_pct": 3.33,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-62.73 (VWAP)",
    "p_trigger": 92.0,
    "p_timeout": 23.5,
    "ev_r": 0.254,
    "p5_r": -1.03,
    "p95_r": 2.97,
    "neighbors_win_rate": 31.8841,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": 81.77,
    "profit_at_target": 245.68,
    "pct_of_budget": 24.6
   }
  ],
  "watchlist": [
   {
    "symbol": "DDW",
    "name": "Demo Corp DDW Inc.",
    "sector": "Financial Services",
    "entry": 150.93,
    "target": 158.51,
    "stop": 148.41,
    "p_target": 16.5,
    "p_stop": 61.3,
    "profit_per_share": null,
    "shares": null,
    "position_cost": null,
    "est_loss": null,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 17868372070.2854,
    "float_shares": 168556992.7322,
    "avg_vol20": 1787591.2189,
    "last_price": 148.5002,
    "prev_close": 138.873,
    "price_check": 150.6314,
    "spread_pct": 0.2,
    "pm_volume": 212255.0,
    "pm_dollar_vol": 30711436.2634,
    "pm_vwap": 144.6912,
    "pm_high": 150.6314,
    "pm_low": 138.6168,
    "gap_pct": 6.9323,
    "pm_vol_pct_avg": 11.8738,
    "scan_rank": 3,
    "catalyst_type": "העלאת תחזית",
    "catalyst_score": 8.0,
    "catalyst_headline": "DDW reports record quarterly revenue, raises guidance",
    "catalyst_time": "2026-11-30T16:00:00-05:00",
    "filings_forms": null,
    "dilution_flag": false,
    "catalyst_source": "rules",
    "atr14": 5.0484,
    "atr_pct": 3.6353,
    "above_ma20": true,
    "above_ma50": true,
    "above_ma200": true,
    "dist_52w_high_pct": 17.3901,
    "ret_5d_pct": 13.1242,
    "prev_high": 140.427,
    "n_gaps_2y": 20,
    "gap_cont_rate": 35.0,
    "gap_fill_rate": 5.0,
    "avg_open_to_high_pct": 1.8474,
    "avg_open_to_low_pct": -2.0602,
    "short_vol_ratio": 0.426,
    "short_pct_float": 0.2303,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.1213,
    "higher_lows": false,
    "vol_trend": 1.1725,
    "mins_since_pm_high": 3,
    "strength": 8.0,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 31.6619,
    "score": 46.1,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 161.03,
    "risk_per_share": 2.5242,
    "risk_pct": 1.67,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-144.69 (VWAP)",
    "p_trigger": 89.3333,
    "p_timeout": 22.2,
    "ev_r": 0.046,
    "p5_r": -1.06,
    "p95_r": 2.95,
    "neighbors_win_rate": 26.8657,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.05R)"
   },
   {
    "symbol": "DAH",
    "name": "Demo Corp DAH Inc.",
    "sector": "Industrials",
    "entry": 19.4,
    "target": 21.28,
    "stop": 18.77,
    "p_target": 14.5,
    "p_stop": 59.1,
    "profit_per_share": null,
    "shares": null,
    "position_cost": null,
    "est_loss": null,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 13931719767.7949,
    "float_shares": 280267770.1692,
    "avg_vol20": 2238363.1834,
    "last_price": 19.312,
    "prev_close": 18.5047,
    "price_check": 19.3145,
    "spread_pct": 0.2,
    "pm_volume": 389640.0,
    "pm_dollar_vol": 7287672.2993,
    "pm_vwap": 18.7036,
    "pm_high": 19.3596,
    "pm_low": 18.3158,
    "gap_pct": 4.3631,
    "pm_vol_pct_avg": 17.4074,
    "scan_rank": 4,
    "catalyst_type": "דילול/הנפקה",
    "catalyst_score": 1.0,
    "catalyst_headline": "Results of Operations",
    "catalyst_time": "2026-11-30T16:00:00-05:00",
    "filings_forms": "8-K",
    "dilution_flag": true,
    "catalyst_source": "rules",
    "atr14": 1.2538,
    "atr_pct": 6.7758,
    "above_ma20": true,
    "above_ma50": true,
    "above_ma200": true,
    "dist_52w_high_pct": 29.8602,
    "ret_5d_pct": -5.4801,
    "prev_high": 18.7066,
    "n_gaps_2y": 34,
    "gap_cont_rate": 32.3529,
    "gap_fill_rate": 29.4118,
    "avg_open_to_high_pct": 2.836,
    "avg_open_to_low_pct": -4.7741,
    "short_vol_ratio": 0.316,
    "short_pct_float": 0.1179,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.2465,
    "higher_lows": true,
    "vol_trend": 0.8164,
    "mins_since_pm_high": 3,
    "strength": 8.5,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 14.6771,
    "score": 4.7,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 21.91,
    "risk_per_share": 0.6269,
    "risk_pct": 3.23,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-18.70 (VWAP)",
    "p_trigger": 90.0,
    "p_timeout": 26.4,
    "ev_r": 0.054,
    "p5_r": -1.03,
    "p95_r": 2.95,
    "neighbors_win_rate": 21.4815,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.05R) · דילול/הנפקה"
   }
  ],
  "provider": "demo"
 },
 "backtest_status.json": {
  "date": "2026-12-01",
  "kind": "backtest",
  "run_id": "local",
  "run_url": null,
  "overall": "done",
  "message": "הבקטסט הסתיים",
  "started": "2026-12-01T06:00:26-05:00",
  "updated": "2026-12-01T06:01:29-05:00",
  "stages": [
   {
    "id": "prep",
    "name": "הכנת נתונים: רשימה, היסטוריה, ספרייה",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T06:00:26-05:00",
    "ended": "2026-12-01T06:01:20-05:00",
    "detail": "240 מניות; ספרייה: 833 בקרי פער"
   },
   {
    "id": "day1",
    "name": "יום 1",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T06:01:20-05:00",
    "ended": "2026-12-01T06:01:22-05:00",
    "detail": "2026-11-23: 1 המלצות, 1 הופעלו, P&L $-19"
   },
   {
    "id": "day2",
    "name": "יום 2",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T06:01:22-05:00",
    "ended": "2026-12-01T06:01:23-05:00",
    "detail": "2026-11-24: 0 המלצות, 0 הופעלו, P&L $+0"
   },
   {
    "id": "day3",
    "name": "יום 3",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T06:01:23-05:00",
    "ended": "2026-12-01T06:01:25-05:00",
    "detail": "2026-11-25: 0 המלצות, 0 הופעלו, P&L $+0"
   },
   {
    "id": "day4",
    "name": "יום 4",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T06:01:25-05:00",
    "ended": "2026-12-01T06:01:27-05:00",
    "detail": "2026-11-27: 1 המלצות, 1 הופעלו, P&L $-94"
   },
   {
    "id": "day5",
    "name": "יום 5",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T06:01:27-05:00",
    "ended": "2026-12-01T06:01:29-05:00",
    "detail": "2026-11-30: 0 המלצות, 0 הופעלו, P&L $+0"
   },
   {
    "id": "summary",
    "name": "סיכום",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T06:01:29-05:00",
    "ended": "2026-12-01T06:01:29-05:00",
    "detail": "2 המלצות, 2 הופעלו, 0 הגיעו ליעד, P&L $-114"
   }
  ],
  "warnings": []
 },
 "backtest.json": {
  "generated_at": "2026-12-01T06:01:29-05:00",
  "summary": {
   "days": 5,
   "from": "2026-11-23",
   "to": "2026-11-30",
   "picks": 2,
   "triggered": 2,
   "wins": 0,
   "stops": 1,
   "win_rate": 0.0,
   "avg_predicted_p_target": 11.9,
   "avg_r": -0.629,
   "total_pnl_usd": -113.92,
   "brier": 0.017,
   "note": "5 ימי מסחר הם מדגם קטן מאוד: התוצאה בודקת שהסוכן עובד מקצה לקצה, ולא מוכיחה יתרון סטטיסטי."
  },
  "days": [
   {
    "date": "2026-11-23",
    "regime": {
     "vix": 17.5,
     "qqq_gap_pct": -0.28,
     "spy_gap_pct": 0.07,
     "regime": "נייטרלי",
     "regime_mult": 1.0
    },
    "picks": [
     {
      "symbol": "DDA",
      "name": "Demo Corp DDA Inc.",
      "sector": "Consumer Cyclical",
      "entry": 118.28,
      "target": 128.99,
      "stop": 114.71,
      "p_target": 17.3,
      "p_stop": 57.5,
      "profit_per_share": 10.71,
      "shares": 21,
      "position_cost": 2483.88,
      "est_loss": 74.97,
      "session_close": "16:00",
      "industry": "Demo industry",
      "market_cap": 33077754852.2667,
      "float_shares": 222047179.7006,
      "avg_vol20": 6481760.839,
      "last_price": 116.1751,
      "prev_close": 110.1929,
      "price_check": 117.3248,
      "spread_pct": null,
      "pm_volume": 1344572.0,
      "pm_dollar_vol": 151614214.7336,
      "pm_vwap": 112.7602,
      "pm_high": 118.0453,
      "pm_low": 109.2734,
      "gap_pct": 5.4288,
      "pm_vol_pct_avg": 20.7439,
      "scan_rank": 1,
      "catalyst_type": "ללא קטליזטור",
      "catalyst_score": 0.0,
      "catalyst_headline": null,
      "catalyst_time": null,
      "filings_forms": null,
      "dilution_flag": false,
      "catalyst_source": "rules",
      "atr14": 7.1385,
      "atr_pct": 6.4782,
      "above_ma20": true,
      "above_ma50": true,
      "above_ma200": true,
      "dist_52w_high_pct": 9.9424,
      "ret_5d_pct": 12.6486,
      "prev_high": 111.5871,
      "n_gaps_2y": 39,
      "gap_cont_rate": 38.4615,
      "gap_fill_rate": 28.2051,
      "avg_open_to_high_pct": 3.3877,
      "avg_open_to_low_pct": -4.7288,
      "short_vol_ratio": 0.528,
      "short_pct_float": 0.21,
      "above_vwap": true,
      "dist_from_pm_high_pct": 0.6744,
      "higher_lows": true,
      "vol_trend": 1.242,
      "mins_since_pm_high": 10,
      "strength": 10.0,
      "qqq_gap_pct": -0.28,
      "spy_gap_pct": 0.07,
      "vix": 17.5,
      "regime": "נייטרלי",
      "regime_mult": 1.0,
      "p_model": 23.0064,
      "score": 25.9,
      "rank": 1,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 132.56,
      "risk_per_share": 3.5693,
      "risk_pct": 3.02,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-112.76 (VWAP)",
      "p_trigger": 90.6667,
      "p_timeout": 25.2,
      "ev_r": 0.161,
      "p5_r": -1.03,
      "p95_r": 2.97,
      "neighbors_win_rate": 25.0,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 74.97,
      "profit_at_target": 224.91,
      "pct_of_budget": 24.8,
      "outcome": {
       "triggered": true,
       "result": "timeout",
       "fill": 119.5968,
       "exit": 118.6715,
       "r": -0.259,
       "trigger_time": "2026-11-23T09:30:00-05:00",
       "mfe_r": 2.088,
       "mae_r": -0.966,
       "exit_time": "2026-11-23T15:59:00-05:00",
       "mfe_window_r": 2.088,
       "mae_window_r": -0.966,
       "pnl_usd": -19.42
      }
     }
    ],
    "shortlist": 3,
    "model_n": 695
   },
   {
    "date": "2026-11-24",
    "regime": {
     "vix": 17.5,
     "qqq_gap_pct": -0.04,
     "spy_gap_pct": 0.13,
     "regime": "נייטרלי",
     "regime_mult": 1.0
    },
    "picks": [],
    "shortlist": 2,
    "model_n": 702
   },
   {
    "date": "2026-11-25",
    "regime": {
     "vix": 17.5,
     "qqq_gap_pct": -0.49,
     "spy_gap_pct": -0.1,
     "regime": "נייטרלי",
     "regime_mult": 1.0
    },
    "picks": [],
    "shortlist": 3,
    "model_n": 706
   },
   {
    "date": "2026-11-27",
    "regime": {
     "vix": 17.5,
     "qqq_gap_pct": 0.19,
     "spy_gap_pct": -0.06,
     "regime": "נייטרלי",
     "regime_mult": 1.0
    },
    "picks": [
     {
      "symbol": "DDT",
      "name": "Demo Corp DDT Inc.",
      "sector": "Industrials",
      "entry": 159.68,
      "target": 179.93,
      "stop": 152.93,
      "p_target": 6.4,
      "p_stop": 42.8,
      "profit_per_share": 20.25,
      "shares": 14,
      "position_cost": 2235.52,
      "est_loss": 94.5,
      "session_close": "13:00",
      "industry": "Demo industry",
      "market_cap": 30002568406.9192,
      "float_shares": 270770334.2923,
      "avg_vol20": 15264896.442,
      "last_price": 158.2827,
      "prev_close": 145.6906,
      "price_check": 156.4434,
      "spread_pct": null,
      "pm_volume": 1954147.0,
      "pm_dollar_vol": 295958704.2292,
      "pm_vwap": 151.4516,
      "pm_high": 159.3615,
      "pm_low": 143.9786,
      "gap_pct": 8.643,
      "pm_vol_pct_avg": 12.8016,
      "scan_rank": 1,
      "catalyst_type": "העלאת תחזית",
      "catalyst_score": 8.0,
      "catalyst_headline": "DDT reports record quarterly revenue, raises guidance",
      "catalyst_time": "2026-11-25T16:00:00-05:00",
      "filings_forms": null,
      "dilution_flag": false,
      "catalyst_source": "rules",
      "atr14": 13.4983,
      "atr_pct": 9.265,
      "above_ma20": false,
      "above_ma50": true,
      "above_ma200": true,
      "dist_52w_high_pct": 32.8185,
      "ret_5d_pct": -13.7374,
      "prev_high": 148.5692,
      "n_gaps_2y": 26,
      "gap_cont_rate": 53.8462,
      "gap_fill_rate": 7.6923,
      "avg_open_to_high_pct": 3.905,
      "avg_open_to_low_pct": -2.8556,
      "short_vol_ratio": 0.318,
      "short_pct_float": 0.2441,
      "above_vwap": true,
      "dist_from_pm_high_pct": 0.6816,
      "higher_lows": true,
      "vol_trend": 1.2568,
      "mins_since_pm_high": 2,
      "strength": 10.0,
      "qqq_gap_pct": 0.19,
      "spy_gap_pct": -0.06,
      "vix": 17.5,
      "regime": "נייטרלי",
      "regime_mult": 1.0,
      "p_model": 21.9746,
      "score": 40.4,
      "rank": 1,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 186.68,
      "risk_per_share": 6.7491,
      "risk_pct": 4.23,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-151.45 (VWAP)",
      "p_trigger": 89.3333,
      "p_timeout": 50.8,
      "ev_r": 0.148,
      "p5_r": -1.02,
      "p95_r": 2.98,
      "neighbors_win_rate": 26.1194,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 94.5,
      "profit_at_target": 283.5,
      "pct_of_budget": 22.4,
      "outcome": {
       "triggered": true,
       "result": "stop",
       "fill": 159.68,
       "exit": 152.93,
       "r": -1.0,
       "trigger_time": "2026-11-27T09:37:00-05:00",
       "mfe_r": 0.014,
       "mae_r": -1.027,
       "exit_time": "2026-11-27T10:52:00-05:00",
       "mfe_window_r": 0.014,
       "mae_window_r": -2.419,
       "pnl_usd": -94.5
      }
     }
    ],
    "shortlist": 3,
    "model_n": 713
   },
   {
    "date": "2026-11-30",
    "regime": {
     "vix": 17.5,
     "qqq_gap_pct": -0.29,
     "spy_gap_pct": 0.04,
     "regime": "נייטרלי",
     "regime_mult": 1.0
    },
    "picks": [],
    "shortlist": 5,
    "model_n": 718
   }
  ],
  "columns": [
   {
    "key": "symbol",
    "label": "סימול",
    "skill": 0,
    "group": "",
    "fmt": "text"
   },
   {
    "key": "name",
    "label": "שם החברה",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "sector",
    "label": "סקטור",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "entry",
    "label": "מחיר כניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "target",
    "label": "מחיר יעד",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "stop",
    "label": "Stop loss",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "p_target",
    "label": "% הגעה ליעד (מונטה קרלו)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "p_stop",
    "label": "% הגעה ל-Stop/LIMIT (מונטה קרלו)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "profit_per_share",
    "label": "רווח למניה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd"
   },
   {
    "key": "shares",
    "label": "כמות מניות לקנייה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "int"
   },
   {
    "key": "position_cost",
    "label": "עלות פוזיציה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "est_loss",
    "label": "הפסד משוער (בסטופ)",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "session_close",
    "label": "סגירת המסחר היום",
    "skill": 1,
    "group": "1 לוח מסחר",
    "fmt": "text"
   },
   {
    "key": "industry",
    "label": "תעשייה",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "market_cap",
    "label": "שווי שוק",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "float_shares",
    "label": "פלוט (מניות)",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "avg_vol20",
    "label": "מחזור יומי ממוצע 20 יום",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "last_price",
    "label": "מחיר טרום-מסחר (Alpaca)",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "prev_close",
    "label": "סגירת אתמול",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "price_check",
    "label": "מחיר עדכני (Yahoo)",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "spread_pct",
    "label": "מרווח bid/ask %",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "pct2"
   },
   {
    "key": "pm_volume",
    "label": "נפח טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "big"
   },
   {
    "key": "pm_dollar_vol",
    "label": "מחזור טרום-מסחר $",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "big"
   },
   {
    "key": "pm_vwap",
    "label": "VWAP טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "pm_high",
    "label": "שיא טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "pm_low",
    "label": "שפל טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "gap_pct",
    "label": "פער %",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "pct"
   },
   {
    "key": "pm_vol_pct_avg",
    "label": "נפח בוקר כ-% מהממוצע",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "pct"
   },
   {
    "key": "scan_rank",
    "label": "דירוג בסריקה",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "int"
   },
   {
    "key": "catalyst_type",
    "label": "סוג קטליזטור",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "catalyst_score",
    "label": "ציון קטליזטור 0-10",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "num"
   },
   {
    "key": "catalyst_headline",
    "label": "כותרת",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "catalyst_time",
    "label": "זמן פרסום",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "time"
   },
   {
    "key": "filings_forms",
    "label": "דיווחי SEC",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "dilution_flag",
    "label": "סימן דילול",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "bool"
   },
   {
    "key": "catalyst_source",
    "label": "מקור הניתוח",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "atr14",
    "label": "ATR 14 יום",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "usd"
   },
   {
    "key": "atr_pct",
    "label": "ATR %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "above_ma20",
    "label": "מעל ממוצע 20",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "above_ma50",
    "label": "מעל ממוצע 50",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "above_ma200",
    "label": "מעל ממוצע 200",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "dist_52w_high_pct",
    "label": "מרחק משיא 52 שבועות %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "ret_5d_pct",
    "label": "תשואה 5 ימים %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "prev_high",
    "label": "גבוה אתמול",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "usd"
   },
   {
    "key": "n_gaps_2y",
    "label": "ימי פער בשנתיים",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "int"
   },
   {
    "key": "gap_cont_rate",
    "label": "% המשך עלייה אחרי פער",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "gap_fill_rate",
    "label": "% סגירת פער",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "avg_open_to_high_pct",
    "label": "ממוצע פתיחה→שיא %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "avg_open_to_low_pct",
    "label": "ממוצע פתיחה→שפל %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "short_vol_ratio",
    "label": "יחס מכירות בחסר (FINRA)",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct_ratio"
   },
   {
    "key": "short_pct_float",
    "label": "שורט % מהפלוט",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct_ratio"
   },
   {
    "key": "above_vwap",
    "label": "מעל VWAP",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "bool"
   },
   {
    "key": "dist_from_pm_high_pct",
    "label": "מרחק משיא הבוקר %",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "pct"
   },
   {
    "key": "higher_lows",
    "label": "שפלים עולים",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "bool"
   },
   {
    "key": "vol_trend",
    "label": "מגמת נפח (30 דק' אחרונות)",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "num"
   },
   {
    "key": "mins_since_pm_high",
    "label": "דקות מאז שיא הבוקר",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "int"
   },
   {
    "key": "strength",
    "label": "ציון מבנה 0-10",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "num"
   },
   {
    "key": "qqq_gap_pct",
    "label": "QQQ טרום-מסחר %",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "pct"
   },
   {
    "key": "spy_gap_pct",
    "label": "SPY טרום-מסחר %",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "pct"
   },
   {
    "key": "vix",
    "label": "VIX",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "num"
   },
   {
    "key": "regime",
    "label": "מצב שוק",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "text"
   },
   {
    "key": "regime_mult",
    "label": "מכפיל שוק",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "num"
   },
   {
    "key": "p_model",
    "label": "% הצלחה לפי המודל",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "pct"
   },
   {
    "key": "score",
    "label": "ציון כולל 0-100",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "num"
   },
   {
    "key": "rank",
    "label": "דירוג סופי",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "int"
   },
   {
    "key": "entry_trigger",
    "label": "טריגר כניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "target2",
    "label": "יעד 2",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "risk_per_share",
    "label": "סיכון למניה (R)",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "risk_pct",
    "label": "סיכון %",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "pct"
   },
   {
    "key": "stop_basis",
    "label": "בסיס הסטופ",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "room_to_prev_high_r",
    "label": "מרחק לגבוה אתמול (R)",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "num"
   },
   {
    "key": "valid_until",
    "label": "תוקף הכניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "cancel_if",
    "label": "ביטול אם",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "p_trigger",
    "label": "% שהכניסה תופעל",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "p_timeout",
    "label": "% יציאה בזמן",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "ev_r",
    "label": "תוחלת (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "p5_r",
    "label": "אחוזון 5 (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "p95_r",
    "label": "אחוזון 95 (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "neighbors_win_rate",
    "label": "% הצלחה בבקרים דומים",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "mc_neighbors",
    "label": "בקרים דומים בסימולציה",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "int"
   },
   {
    "key": "mc_source",
    "label": "מקור התשואות",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "text"
   },
   {
    "key": "risk_usd",
    "label": "סיכון $",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "profit_at_target",
    "label": "רווח ביעד $",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "pct_of_budget",
    "label": "% מהתקציב",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "pct"
   }
  ],
  "provider": "demo"
 },
 "status.json": {
  "date": "2026-12-01",
  "kind": "morning",
  "run_id": "local",
  "run_url": null,
  "overall": "done",
  "message": "הסתיים",
  "started": "2026-12-01T06:55:00-05:00",
  "updated": "2026-12-01T09:07:00-05:00",
  "stages": [
   {
    "id": "wake",
    "name": "בדיקת יום מסחר ושעון",
    "skill": 1,
    "state": "done",
    "started": "2026-12-01T06:55:00-05:00",
    "ended": "2026-12-01T06:55:00-05:00",
    "detail": "יום מסחר. פתיחה 09:30, סגירה 16:00. דדליין להמלצות 09:20"
   },
   {
    "id": "universe",
    "name": "בניית רשימת מניות נאסד\"ק",
    "skill": 2,
    "state": "done",
    "started": "2026-12-01T07:30:00-05:00",
    "ended": "2026-12-01T07:30:00-05:00",
    "detail": "240 מניות רגילות (בלי ETF, וורנטים, זכויות)"
   },
   {
    "id": "daily",
    "name": "היסטוריה יומית של שנתיים",
    "skill": 6,
    "state": "done",
    "started": "2026-12-01T07:30:20-05:00",
    "ended": "2026-12-01T07:30:20-05:00",
    "detail": "242 מניות, 138,182 נרות"
   },
   {
    "id": "library",
    "name": "ספריית בקרי פער ולמידת המודל",
    "skill": 9,
    "state": "done",
    "started": "2026-12-01T07:31:20-05:00",
    "ended": "2026-12-01T07:31:20-05:00",
    "detail": "833 בקרי פער בספרייה; מודל אומן על 722 עסקאות, AUC 0.65"
   },
   {
    "id": "regime",
    "name": "מצב השוק",
    "skill": 8,
    "state": "done",
    "started": "2026-12-01T07:45:00-05:00",
    "ended": "2026-12-01T09:01:00-05:00",
    "detail": "נייטרלי · QQQ -0.37% · VIX 17.5"
   },
   {
    "id": "scan1",
    "name": "סריקה 1",
    "skill": 4,
    "state": "done",
    "started": "2026-12-01T07:45:00-05:00",
    "ended": "2026-12-01T07:45:00-05:00",
    "detail": "נסרקו 158 מניות עם מסחר בבוקר; 2 עברו סינון; ברשימה הקצרה 2 (נתונים עד 07:29)"
   },
   {
    "id": "scan2",
    "name": "סריקה 2",
    "skill": 4,
    "state": "done",
    "started": "2026-12-01T08:20:00-05:00",
    "ended": "2026-12-01T08:20:00-05:00",
    "detail": "נסרקו 158 מניות עם מסחר בבוקר; 3 עברו סינון; ברשימה הקצרה 3 (נתונים עד 08:04)"
   },
   {
    "id": "scan3",
    "name": "סריקה סופית",
    "skill": 4,
    "state": "done",
    "started": "2026-12-01T09:01:00-05:00",
    "ended": "2026-12-01T09:01:00-05:00",
    "detail": "נסרקו 159 מניות עם מסחר בבוקר; 4 עברו סינון; ברשימה הקצרה 4 (נתונים עד 08:45)"
   },
   {
    "id": "catalyst",
    "name": "ניתוח קטליזטורים וחדשות",
    "skill": 5,
    "state": "done",
    "started": "2026-12-01T09:01:40-05:00",
    "ended": "2026-12-01T09:01:40-05:00",
    "detail": "נותחו 4 מניות (מקור: rules)"
   },
   {
    "id": "history",
    "name": "ניתוח היסטורי ומבנה הבוקר",
    "skill": 6,
    "state": "done",
    "started": "2026-12-01T09:02:40-05:00",
    "ended": "2026-12-01T09:02:40-05:00",
    "detail": "4 מניות; 0 בעצירת מסחר"
   },
   {
    "id": "quote",
    "name": "אימות מחיר עדכני (Yahoo)",
    "skill": 3,
    "state": "done",
    "started": "2026-12-01T09:06:00-05:00",
    "ended": "2026-12-01T09:06:00-05:00",
    "detail": "התקבל מחיר עדכני ל-4/4 מניות"
   },
   {
    "id": "score",
    "name": "דירוג",
    "skill": 9,
    "state": "done",
    "started": "2026-12-01T09:06:30-05:00",
    "ended": "2026-12-01T09:06:30-05:00",
    "detail": "חושבה הסתברות מודל"
   },
   {
    "id": "plan",
    "name": "מחיר כניסה, יעד וסטופ",
    "skill": 10,
    "state": "done",
    "started": "2026-12-01T09:06:30-05:00",
    "ended": "2026-12-01T09:06:30-05:00",
    "detail": "4/4 תוכניות בתוך מגבלת הסיכון"
   },
   {
    "id": "mc",
    "name": "סימולציית מונטה קרלו",
    "skill": 11,
    "state": "done",
    "started": "2026-12-01T09:06:40-05:00",
    "ended": "2026-12-01T09:06:40-05:00",
    "detail": "4 מניות; 10,000 מסלולים למניה"
   },
   {
    "id": "risk",
    "name": "ניהול סיכונים וכמויות",
    "skill": 12,
    "state": "done",
    "started": "2026-12-01T09:07:00-05:00",
    "ended": "2026-12-01T09:07:00-05:00",
    "detail": "2 המלצות; סך עלות $4,926; סך סיכון $177"
   },
   {
    "id": "publish",
    "name": "פרסום לדפדפן ולטלגרם",
    "skill": 13,
    "state": "done",
    "started": "2026-12-01T09:07:00-05:00",
    "ended": "2026-12-01T09:07:00-05:00",
    "detail": "2 המלצות פורסמו ב-09:07 · טלגרם: לא נשלח"
   }
  ],
  "warnings": [],
  "regime": {
   "vix": 17.5,
   "qqq_gap_pct": -0.37,
   "spy_gap_pct": 0.19,
   "regime": "נייטרלי",
   "regime_mult": 1.0
  }
 },
 "history/2026-12-01.json": {
  "date": "2026-12-01",
  "stage": "final",
  "generated_at": "2026-12-01T09:07:00-05:00",
  "partial": false,
  "deadline": "2026-12-01T09:20:00-05:00",
  "data_cutoff": "2026-12-01T08:45:00-05:00",
  "regime": {
   "vix": 17.5,
   "qqq_gap_pct": -0.37,
   "spy_gap_pct": 0.19,
   "regime": "נייטרלי",
   "regime_mult": 1.0
  },
  "model": {
   "trained_on": 722,
   "auc": 0.6536830948595654,
   "base_rate": 0.26038781163434904
  },
  "budget": {
   "total_usd": 10000,
   "risk_per_trade_pct": 1.0,
   "max_position_pct": 25,
   "max_positions": 5,
   "daily_max_loss_r": 3
  },
  "columns": [
   {
    "key": "symbol",
    "label": "סימול",
    "skill": 0,
    "group": "",
    "fmt": "text"
   },
   {
    "key": "name",
    "label": "שם החברה",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "sector",
    "label": "סקטור",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "entry",
    "label": "מחיר כניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "target",
    "label": "מחיר יעד",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "stop",
    "label": "Stop loss",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "p_target",
    "label": "% הגעה ליעד (מונטה קרלו)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "p_stop",
    "label": "% הגעה ל-Stop/LIMIT (מונטה קרלו)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "profit_per_share",
    "label": "רווח למניה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd"
   },
   {
    "key": "shares",
    "label": "כמות מניות לקנייה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "int"
   },
   {
    "key": "position_cost",
    "label": "עלות פוזיציה",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "est_loss",
    "label": "הפסד משוער (בסטופ)",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "session_close",
    "label": "סגירת המסחר היום",
    "skill": 1,
    "group": "1 לוח מסחר",
    "fmt": "text"
   },
   {
    "key": "industry",
    "label": "תעשייה",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "text"
   },
   {
    "key": "market_cap",
    "label": "שווי שוק",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "float_shares",
    "label": "פלוט (מניות)",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "avg_vol20",
    "label": "מחזור יומי ממוצע 20 יום",
    "skill": 2,
    "group": "2 מניה וחברה",
    "fmt": "big"
   },
   {
    "key": "last_price",
    "label": "מחיר טרום-מסחר (Alpaca)",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "prev_close",
    "label": "סגירת אתמול",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "price_check",
    "label": "מחיר עדכני (Yahoo)",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "spread_pct",
    "label": "מרווח bid/ask %",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "pct2"
   },
   {
    "key": "pm_volume",
    "label": "נפח טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "big"
   },
   {
    "key": "pm_dollar_vol",
    "label": "מחזור טרום-מסחר $",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "big"
   },
   {
    "key": "pm_vwap",
    "label": "VWAP טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "pm_high",
    "label": "שיא טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "pm_low",
    "label": "שפל טרום-מסחר",
    "skill": 3,
    "group": "3 נתוני בוקר",
    "fmt": "usd"
   },
   {
    "key": "gap_pct",
    "label": "פער %",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "pct"
   },
   {
    "key": "pm_vol_pct_avg",
    "label": "נפח בוקר כ-% מהממוצע",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "pct"
   },
   {
    "key": "scan_rank",
    "label": "דירוג בסריקה",
    "skill": 4,
    "group": "4 סריקה",
    "fmt": "int"
   },
   {
    "key": "catalyst_type",
    "label": "סוג קטליזטור",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "catalyst_score",
    "label": "ציון קטליזטור 0-10",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "num"
   },
   {
    "key": "catalyst_headline",
    "label": "כותרת",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "catalyst_time",
    "label": "זמן פרסום",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "time"
   },
   {
    "key": "filings_forms",
    "label": "דיווחי SEC",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "dilution_flag",
    "label": "סימן דילול",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "bool"
   },
   {
    "key": "catalyst_source",
    "label": "מקור הניתוח",
    "skill": 5,
    "group": "5 קטליזטור",
    "fmt": "text"
   },
   {
    "key": "atr14",
    "label": "ATR 14 יום",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "usd"
   },
   {
    "key": "atr_pct",
    "label": "ATR %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "above_ma20",
    "label": "מעל ממוצע 20",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "above_ma50",
    "label": "מעל ממוצע 50",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "above_ma200",
    "label": "מעל ממוצע 200",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "bool"
   },
   {
    "key": "dist_52w_high_pct",
    "label": "מרחק משיא 52 שבועות %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "ret_5d_pct",
    "label": "תשואה 5 ימים %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "prev_high",
    "label": "גבוה אתמול",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "usd"
   },
   {
    "key": "n_gaps_2y",
    "label": "ימי פער בשנתיים",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "int"
   },
   {
    "key": "gap_cont_rate",
    "label": "% המשך עלייה אחרי פער",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "gap_fill_rate",
    "label": "% סגירת פער",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "avg_open_to_high_pct",
    "label": "ממוצע פתיחה→שיא %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "avg_open_to_low_pct",
    "label": "ממוצע פתיחה→שפל %",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct"
   },
   {
    "key": "short_vol_ratio",
    "label": "יחס מכירות בחסר (FINRA)",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct_ratio"
   },
   {
    "key": "short_pct_float",
    "label": "שורט % מהפלוט",
    "skill": 6,
    "group": "6 היסטוריה",
    "fmt": "pct_ratio"
   },
   {
    "key": "above_vwap",
    "label": "מעל VWAP",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "bool"
   },
   {
    "key": "dist_from_pm_high_pct",
    "label": "מרחק משיא הבוקר %",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "pct"
   },
   {
    "key": "higher_lows",
    "label": "שפלים עולים",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "bool"
   },
   {
    "key": "vol_trend",
    "label": "מגמת נפח (30 דק' אחרונות)",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "num"
   },
   {
    "key": "mins_since_pm_high",
    "label": "דקות מאז שיא הבוקר",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "int"
   },
   {
    "key": "strength",
    "label": "ציון מבנה 0-10",
    "skill": 7,
    "group": "7 מבנה בוקר",
    "fmt": "num"
   },
   {
    "key": "qqq_gap_pct",
    "label": "QQQ טרום-מסחר %",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "pct"
   },
   {
    "key": "spy_gap_pct",
    "label": "SPY טרום-מסחר %",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "pct"
   },
   {
    "key": "vix",
    "label": "VIX",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "num"
   },
   {
    "key": "regime",
    "label": "מצב שוק",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "text"
   },
   {
    "key": "regime_mult",
    "label": "מכפיל שוק",
    "skill": 8,
    "group": "8 מצב שוק",
    "fmt": "num"
   },
   {
    "key": "p_model",
    "label": "% הצלחה לפי המודל",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "pct"
   },
   {
    "key": "score",
    "label": "ציון כולל 0-100",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "num"
   },
   {
    "key": "rank",
    "label": "דירוג סופי",
    "skill": 9,
    "group": "9 דירוג",
    "fmt": "int"
   },
   {
    "key": "entry_trigger",
    "label": "טריגר כניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "target2",
    "label": "יעד 2",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "risk_per_share",
    "label": "סיכון למניה (R)",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "usd"
   },
   {
    "key": "risk_pct",
    "label": "סיכון %",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "pct"
   },
   {
    "key": "stop_basis",
    "label": "בסיס הסטופ",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "room_to_prev_high_r",
    "label": "מרחק לגבוה אתמול (R)",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "num"
   },
   {
    "key": "valid_until",
    "label": "תוקף הכניסה",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "cancel_if",
    "label": "ביטול אם",
    "skill": 10,
    "group": "10 תוכנית",
    "fmt": "text"
   },
   {
    "key": "p_trigger",
    "label": "% שהכניסה תופעל",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "p_timeout",
    "label": "% יציאה בזמן",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "ev_r",
    "label": "תוחלת (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "p5_r",
    "label": "אחוזון 5 (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "p95_r",
    "label": "אחוזון 95 (R)",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "num"
   },
   {
    "key": "neighbors_win_rate",
    "label": "% הצלחה בבקרים דומים",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "pct"
   },
   {
    "key": "mc_neighbors",
    "label": "בקרים דומים בסימולציה",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "int"
   },
   {
    "key": "mc_source",
    "label": "מקור התשואות",
    "skill": 11,
    "group": "11 מונטה קרלו",
    "fmt": "text"
   },
   {
    "key": "risk_usd",
    "label": "סיכון $",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "profit_at_target",
    "label": "רווח ביעד $",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "usd0"
   },
   {
    "key": "pct_of_budget",
    "label": "% מהתקציב",
    "skill": 12,
    "group": "12 סיכון",
    "fmt": "pct"
   }
  ],
  "picks": [
   {
    "symbol": "DBK",
    "name": "Demo Corp DBK Inc.",
    "sector": "Technology",
    "entry": 49.33,
    "target": 55.06,
    "stop": 47.42,
    "p_target": 20.1,
    "p_stop": 57.2,
    "profit_per_share": 5.73,
    "shares": 50,
    "position_cost": 2466.5,
    "est_loss": 95.5,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 46475390721.6362,
    "float_shares": 179186775.173,
    "avg_vol20": 8012453.2391,
    "last_price": 48.8666,
    "prev_close": 45.5339,
    "price_check": 48.8602,
    "spread_pct": 0.2,
    "pm_volume": 1715714.0,
    "pm_dollar_vol": 80917596.3659,
    "pm_vwap": 47.1626,
    "pm_high": 49.233,
    "pm_low": 45.1231,
    "gap_pct": 7.3192,
    "pm_vol_pct_avg": 21.4131,
    "scan_rank": 1,
    "catalyst_type": "FDA/רגולציה",
    "catalyst_score": 8.0,
    "catalyst_headline": "DBK announces FDA approval",
    "catalyst_time": "2026-11-30T16:00:00-05:00",
    "filings_forms": null,
    "dilution_flag": false,
    "catalyst_source": "rules",
    "atr14": 3.8187,
    "atr_pct": 8.3866,
    "above_ma20": true,
    "above_ma50": true,
    "above_ma200": true,
    "dist_52w_high_pct": 9.2473,
    "ret_5d_pct": 22.9536,
    "prev_high": 47.5039,
    "n_gaps_2y": 45,
    "gap_cont_rate": 31.1111,
    "gap_fill_rate": 31.1111,
    "avg_open_to_high_pct": 3.728,
    "avg_open_to_low_pct": -4.8186,
    "short_vol_ratio": 0.242,
    "short_pct_float": 0.1791,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.7497,
    "higher_lows": true,
    "vol_trend": 0.8952,
    "mins_since_pm_high": 20,
    "strength": 8.5,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 20.0542,
    "score": 41.4,
    "rank": 1,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 56.97,
    "risk_per_share": 1.9094,
    "risk_pct": 3.87,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-47.16 (VWAP)",
    "p_trigger": 90.0,
    "p_timeout": 22.7,
    "ev_r": 0.222,
    "p5_r": -1.03,
    "p95_r": 2.97,
    "neighbors_win_rate": 31.1111,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": 95.5,
    "profit_at_target": 286.5,
    "pct_of_budget": 24.7
   },
   {
    "symbol": "DCZ",
    "name": "Demo Corp DCZ Inc.",
    "sector": "Consumer Cyclical",
    "entry": 66.47,
    "target": 73.11,
    "stop": 64.26,
    "p_target": 20.3,
    "p_stop": 56.2,
    "profit_per_share": 6.64,
    "shares": 37,
    "position_cost": 2459.39,
    "est_loss": 81.77,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 36393488276.4865,
    "float_shares": 97309193.4492,
    "avg_vol20": 790273.476,
    "last_price": 65.506,
    "prev_close": 59.5771,
    "price_check": 66.3405,
    "spread_pct": 0.2,
    "pm_volume": 121770.0,
    "pm_dollar_vol": 7638924.0657,
    "pm_vwap": 62.7324,
    "pm_high": 66.3405,
    "pm_low": 59.408,
    "gap_pct": 9.9517,
    "pm_vol_pct_avg": 15.4086,
    "scan_rank": 2,
    "catalyst_type": "ללא קטליזטור",
    "catalyst_score": 0.0,
    "catalyst_headline": null,
    "catalyst_time": null,
    "filings_forms": null,
    "dilution_flag": false,
    "catalyst_source": "rules",
    "atr14": 4.4271,
    "atr_pct": 7.4308,
    "above_ma20": true,
    "above_ma50": true,
    "above_ma200": true,
    "dist_52w_high_pct": 1.0596,
    "ret_5d_pct": 9.5246,
    "prev_high": 60.1625,
    "n_gaps_2y": 27,
    "gap_cont_rate": 51.8519,
    "gap_fill_rate": 25.9259,
    "avg_open_to_high_pct": 4.5366,
    "avg_open_to_low_pct": -3.7824,
    "short_vol_ratio": 0.386,
    "short_pct_float": 0.0642,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.1907,
    "higher_lows": true,
    "vol_trend": 0.8829,
    "mins_since_pm_high": 20,
    "strength": 8.5,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 26.663,
    "score": 33.2,
    "rank": 2,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 75.33,
    "risk_per_share": 2.2135,
    "risk_pct": 3.33,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-62.73 (VWAP)",
    "p_trigger": 92.0,
    "p_timeout": 23.5,
    "ev_r": 0.254,
    "p5_r": -1.03,
    "p95_r": 2.97,
    "neighbors_win_rate": 31.8841,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": 81.77,
    "profit_at_target": 245.68,
    "pct_of_budget": 24.6
   }
  ],
  "watchlist": [
   {
    "symbol": "DDW",
    "name": "Demo Corp DDW Inc.",
    "sector": "Financial Services",
    "entry": 150.93,
    "target": 158.51,
    "stop": 148.41,
    "p_target": 16.5,
    "p_stop": 61.3,
    "profit_per_share": null,
    "shares": null,
    "position_cost": null,
    "est_loss": null,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 17868372070.2854,
    "float_shares": 168556992.7322,
    "avg_vol20": 1787591.2189,
    "last_price": 148.5002,
    "prev_close": 138.873,
    "price_check": 150.6314,
    "spread_pct": 0.2,
    "pm_volume": 212255.0,
    "pm_dollar_vol": 30711436.2634,
    "pm_vwap": 144.6912,
    "pm_high": 150.6314,
    "pm_low": 138.6168,
    "gap_pct": 6.9323,
    "pm_vol_pct_avg": 11.8738,
    "scan_rank": 3,
    "catalyst_type": "העלאת תחזית",
    "catalyst_score": 8.0,
    "catalyst_headline": "DDW reports record quarterly revenue, raises guidance",
    "catalyst_time": "2026-11-30T16:00:00-05:00",
    "filings_forms": null,
    "dilution_flag": false,
    "catalyst_source": "rules",
    "atr14": 5.0484,
    "atr_pct": 3.6353,
    "above_ma20": true,
    "above_ma50": true,
    "above_ma200": true,
    "dist_52w_high_pct": 17.3901,
    "ret_5d_pct": 13.1242,
    "prev_high": 140.427,
    "n_gaps_2y": 20,
    "gap_cont_rate": 35.0,
    "gap_fill_rate": 5.0,
    "avg_open_to_high_pct": 1.8474,
    "avg_open_to_low_pct": -2.0602,
    "short_vol_ratio": 0.426,
    "short_pct_float": 0.2303,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.1213,
    "higher_lows": false,
    "vol_trend": 1.1725,
    "mins_since_pm_high": 3,
    "strength": 8.0,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 31.6619,
    "score": 46.1,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 161.03,
    "risk_per_share": 2.5242,
    "risk_pct": 1.67,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-144.69 (VWAP)",
    "p_trigger": 89.3333,
    "p_timeout": 22.2,
    "ev_r": 0.046,
    "p5_r": -1.06,
    "p95_r": 2.95,
    "neighbors_win_rate": 26.8657,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.05R)"
   },
   {
    "symbol": "DAH",
    "name": "Demo Corp DAH Inc.",
    "sector": "Industrials",
    "entry": 19.4,
    "target": 21.28,
    "stop": 18.77,
    "p_target": 14.5,
    "p_stop": 59.1,
    "profit_per_share": null,
    "shares": null,
    "position_cost": null,
    "est_loss": null,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 13931719767.7949,
    "float_shares": 280267770.1692,
    "avg_vol20": 2238363.1834,
    "last_price": 19.312,
    "prev_close": 18.5047,
    "price_check": 19.3145,
    "spread_pct": 0.2,
    "pm_volume": 389640.0,
    "pm_dollar_vol": 7287672.2993,
    "pm_vwap": 18.7036,
    "pm_high": 19.3596,
    "pm_low": 18.3158,
    "gap_pct": 4.3631,
    "pm_vol_pct_avg": 17.4074,
    "scan_rank": 4,
    "catalyst_type": "דילול/הנפקה",
    "catalyst_score": 1.0,
    "catalyst_headline": "Results of Operations",
    "catalyst_time": "2026-11-30T16:00:00-05:00",
    "filings_forms": "8-K",
    "dilution_flag": true,
    "catalyst_source": "rules",
    "atr14": 1.2538,
    "atr_pct": 6.7758,
    "above_ma20": true,
    "above_ma50": true,
    "above_ma200": true,
    "dist_52w_high_pct": 29.8602,
    "ret_5d_pct": -5.4801,
    "prev_high": 18.7066,
    "n_gaps_2y": 34,
    "gap_cont_rate": 32.3529,
    "gap_fill_rate": 29.4118,
    "avg_open_to_high_pct": 2.836,
    "avg_open_to_low_pct": -4.7741,
    "short_vol_ratio": 0.316,
    "short_pct_float": 0.1179,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.2465,
    "higher_lows": true,
    "vol_trend": 0.8164,
    "mins_since_pm_high": 3,
    "strength": 8.5,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 14.6771,
    "score": 4.7,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 21.91,
    "risk_per_share": 0.6269,
    "risk_pct": 3.23,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-18.70 (VWAP)",
    "p_trigger": 90.0,
    "p_timeout": 26.4,
    "ev_r": 0.054,
    "p5_r": -1.03,
    "p95_r": 2.95,
    "neighbors_win_rate": 21.4815,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.05R) · דילול/הנפקה"
   }
  ],
  "provider": "demo"
 },
 "backtest_full/progress.json": {
  "strategy": "1047b2c6a4",
  "rule": "כניסה בפריצת שיא הבוקר עד 10:30; סטופ 0.5×ATR; יעד 3.0R; יציאה עד 16:00; פער 4.0–10.0%; נפח בוקר עד 25.0% מהממוצע",
  "from": "2026-08-03",
  "to": "2026-11-30",
  "total_days": 84,
  "done_days": 84,
  "state": "done",
  "updated": "2026-12-01T06:06:59-05:00",
  "started": "2026-12-01T06:01:49-05:00",
  "run_url": null,
  "message": "הבקטסט המלא הסתיים",
  "warnings": [],
  "current_day": "2026-11-30",
  "eta_minutes": 0
 },
 "backtest_full/summary.json": {
  "generated_at": "2026-12-01T06:06:59-05:00",
  "headline": {
   "trading_days": 84,
   "days_with_picks": 55,
   "candidates": 286,
   "picks": 90,
   "triggered": 73,
   "trigger_rate": 81.1,
   "wins": 12,
   "stops": 44,
   "timeouts": 17,
   "win_rate": 16.4,
   "avg_r_triggered": 0.046,
   "expectancy_r_per_pick": 0.038,
   "profit_factor": 1.072,
   "total_pnl_usd": 130.7,
   "max_drawdown_usd": -642.84,
   "best_day_usd": 320.37,
   "worst_day_usd": -190.42,
   "avg_predicted_p_target": 18.195,
   "avg_predicted_p_trigger": 86.785
  },
  "baselines": [
   {
    "label": "ההמלצות של הסוכן",
    "n": 90,
    "trigger_rate": 81.1,
    "win_rate": 16.4,
    "stop_rate": 60.3,
    "avg_r_triggered": 0.046,
    "expectancy_r": 0.038,
    "key": "picks"
   },
   {
    "label": "כל המועמדים ברשימה הקצרה (בלי בחירה)",
    "n": 286,
    "trigger_rate": 77.6,
    "win_rate": 18.9,
    "stop_rate": 59.5,
    "avg_r_triggered": 0.083,
    "expectancy_r": 0.065,
    "key": "all"
   },
   {
    "label": "הפער הגדול ביותר בכל יום",
    "n": 81,
    "trigger_rate": 87.7,
    "win_rate": 15.5,
    "stop_rate": 63.4,
    "avg_r_triggered": -0.074,
    "expectancy_r": -0.065,
    "key": "top_gap"
   }
  ],
  "variants": [
   {
    "label": "עד 5 לפי ציון (הכלל הנוכחי)",
    "n": 90,
    "trigger_rate": 81.1,
    "win_rate": 16.4,
    "stop_rate": 60.3,
    "avg_r_triggered": 0.046,
    "expectancy_r": 0.038,
    "key": "score"
   },
   {
    "label": "עד 5 לפי ציון × הסתברות הפעלה",
    "n": 90,
    "trigger_rate": 81.1,
    "win_rate": 16.4,
    "stop_rate": 60.3,
    "avg_r_triggered": 0.046,
    "expectancy_r": 0.038,
    "key": "score_trig"
   },
   {
    "label": "עד 5 לפי תוחלת × הסתברות הפעלה",
    "n": 90,
    "trigger_rate": 81.1,
    "win_rate": 16.4,
    "stop_rate": 60.3,
    "avg_r_triggered": 0.046,
    "expectancy_r": 0.038,
    "key": "ev_trig"
   },
   {
    "label": "עד 5 לפי ציון, רק אם הסתברות הפעלה ≥ 50%",
    "n": 90,
    "trigger_rate": 81.1,
    "win_rate": 16.4,
    "stop_rate": 60.3,
    "avg_r_triggered": 0.046,
    "expectancy_r": 0.038,
    "key": "trig50"
   },
   {
    "label": "רק המניה המובילה בכל יום",
    "n": 55,
    "trigger_rate": 87.3,
    "win_rate": 16.7,
    "stop_rate": 64.6,
    "avg_r_triggered": -0.023,
    "expectancy_r": -0.02,
    "key": "top1"
   }
  ],
  "calibration_target": [
   {
    "label": "0-10%",
    "n": 5,
    "predicted": 7.58,
    "actual": 20.0
   },
   {
    "label": "10-20%",
    "n": 201,
    "predicted": 15.3,
    "actual": 17.9
   },
   {
    "label": "20-30%",
    "n": 16,
    "predicted": 21.394,
    "actual": 31.2
   }
  ],
  "calibration_trigger": [
   {
    "label": "40-60%",
    "n": 10,
    "predicted": 49.667,
    "actual": 30.0
   },
   {
    "label": "60-80%",
    "n": 53,
    "predicted": 73.245,
    "actual": 66.0
   },
   {
    "label": "80-100%",
    "n": 223,
    "predicted": 89.537,
    "actual": 82.5
   }
  ],
  "brier": 0.153,
  "score_quintiles": [
   {
    "label": "1 (נמוך)",
    "n": 58,
    "trigger_rate": 69.0,
    "win_rate": 20.0,
    "stop_rate": 57.5,
    "avg_r_triggered": 0.082,
    "expectancy_r": 0.057
   },
   {
    "label": "2",
    "n": 57,
    "trigger_rate": 86.0,
    "win_rate": 14.3,
    "stop_rate": 65.3,
    "avg_r_triggered": -0.103,
    "expectancy_r": -0.088
   },
   {
    "label": "3",
    "n": 57,
    "trigger_rate": 73.7,
    "win_rate": 16.7,
    "stop_rate": 54.8,
    "avg_r_triggered": 0.185,
    "expectancy_r": 0.136
   },
   {
    "label": "4",
    "n": 57,
    "trigger_rate": 80.7,
    "win_rate": 23.9,
    "stop_rate": 56.5,
    "avg_r_triggered": 0.242,
    "expectancy_r": 0.195
   },
   {
    "label": "5 (גבוה)",
    "n": 57,
    "trigger_rate": 78.9,
    "win_rate": 20.0,
    "stop_rate": 62.2,
    "avg_r_triggered": 0.03,
    "expectancy_r": 0.024
   }
  ],
  "score_r_spearman": -0.013,
  "by": {
   "gap": [
    {
     "label": "4-6%",
     "n": 135,
     "trigger_rate": 71.1,
     "win_rate": 16.7,
     "stop_rate": 57.3,
     "avg_r_triggered": 0.108,
     "expectancy_r": 0.077
    },
    {
     "label": "6-10%",
     "n": 151,
     "trigger_rate": 83.4,
     "win_rate": 20.6,
     "stop_rate": 61.1,
     "avg_r_triggered": 0.064,
     "expectancy_r": 0.054
    },
    {
     "label": "10-20%",
     "n": 0,
     "trigger_rate": null,
     "win_rate": null,
     "stop_rate": null,
     "avg_r_triggered": null,
     "expectancy_r": null
    },
    {
     "label": "20-40%",
     "n": 0,
     "trigger_rate": null,
     "win_rate": null,
     "stop_rate": null,
     "avg_r_triggered": null,
     "expectancy_r": null
    },
    {
     "label": "40%+",
     "n": 0,
     "trigger_rate": null,
     "win_rate": null,
     "stop_rate": null,
     "avg_r_triggered": null,
     "expectancy_r": null
    }
   ],
   "strength": [
    {
     "label": "0-4",
     "n": 7,
     "trigger_rate": 28.6,
     "win_rate": 0.0,
     "stop_rate": 50.0,
     "avg_r_triggered": 0.457,
     "expectancy_r": 0.131
    },
    {
     "label": "4-6",
     "n": 17,
     "trigger_rate": 64.7,
     "win_rate": 27.3,
     "stop_rate": 27.3,
     "avg_r_triggered": 1.204,
     "expectancy_r": 0.779
    },
    {
     "label": "6-8",
     "n": 42,
     "trigger_rate": 61.9,
     "win_rate": 26.9,
     "stop_rate": 46.2,
     "avg_r_triggered": 0.623,
     "expectancy_r": 0.386
    },
    {
     "label": "8-10",
     "n": 220,
     "trigger_rate": 83.2,
     "win_rate": 17.5,
     "stop_rate": 63.4,
     "avg_r_triggered": -0.065,
     "expectancy_r": -0.054
    }
   ],
   "pm_volume": [
    {
     "label": "<10%",
     "n": 61,
     "trigger_rate": 68.9,
     "win_rate": 19.0,
     "stop_rate": 61.9,
     "avg_r_triggered": 0.025,
     "expectancy_r": 0.018
    },
    {
     "label": "10-25%",
     "n": 225,
     "trigger_rate": 80.0,
     "win_rate": 18.9,
     "stop_rate": 58.9,
     "avg_r_triggered": 0.097,
     "expectancy_r": 0.078
    },
    {
     "label": "25-50%",
     "n": 0,
     "trigger_rate": null,
     "win_rate": null,
     "stop_rate": null,
     "avg_r_triggered": null,
     "expectancy_r": null
    },
    {
     "label": "50-100%",
     "n": 0,
     "trigger_rate": null,
     "win_rate": null,
     "stop_rate": null,
     "avg_r_triggered": null,
     "expectancy_r": null
    },
    {
     "label": "100%+",
     "n": 0,
     "trigger_rate": null,
     "win_rate": null,
     "stop_rate": null,
     "avg_r_triggered": null,
     "expectancy_r": null
    }
   ],
   "price": [
    {
     "label": "<$5",
     "n": 2,
     "trigger_rate": 100.0,
     "win_rate": 50.0,
     "stop_rate": 0.0,
     "avg_r_triggered": 2.304,
     "expectancy_r": 2.304
    },
    {
     "label": "$5-10",
     "n": 11,
     "trigger_rate": 81.8,
     "win_rate": 33.3,
     "stop_rate": 55.6,
     "avg_r_triggered": 0.377,
     "expectancy_r": 0.308
    },
    {
     "label": "$10-20",
     "n": 44,
     "trigger_rate": 75.0,
     "win_rate": 15.2,
     "stop_rate": 60.6,
     "avg_r_triggered": -0.025,
     "expectancy_r": -0.019
    },
    {
     "label": "$20-50",
     "n": 78,
     "trigger_rate": 75.6,
     "win_rate": 25.4,
     "stop_rate": 54.2,
     "avg_r_triggered": 0.234,
     "expectancy_r": 0.177
    },
    {
     "label": "$50+",
     "n": 151,
     "trigger_rate": 78.8,
     "win_rate": 15.1,
     "stop_rate": 63.0,
     "avg_r_triggered": -0.021,
     "expectancy_r": -0.016
    }
   ],
   "catalyst": [
    {
     "label": "FDA/רגולציה",
     "n": 35,
     "trigger_rate": 77.1,
     "win_rate": 29.6,
     "stop_rate": 48.1,
     "avg_r_triggered": 0.517,
     "expectancy_r": 0.399
    },
    {
     "label": "דוח רבעוני (8-K 2.02)",
     "n": 32,
     "trigger_rate": 78.1,
     "win_rate": 20.0,
     "stop_rate": 68.0,
     "avg_r_triggered": -0.162,
     "expectancy_r": -0.127
    },
    {
     "label": "דילול/הנפקה",
     "n": 74,
     "trigger_rate": 75.7,
     "win_rate": 23.2,
     "stop_rate": 55.4,
     "avg_r_triggered": 0.206,
     "expectancy_r": 0.156
    },
    {
     "label": "העלאת תחזית",
     "n": 40,
     "trigger_rate": 75.0,
     "win_rate": 13.3,
     "stop_rate": 60.0,
     "avg_r_triggered": 0.06,
     "expectancy_r": 0.045
    },
    {
     "label": "חוזה/שותפות",
     "n": 31,
     "trigger_rate": 71.0,
     "win_rate": 22.7,
     "stop_rate": 59.1,
     "avg_r_triggered": 0.198,
     "expectancy_r": 0.14
    },
    {
     "label": "ללא קטליזטור",
     "n": 74,
     "trigger_rate": 83.8,
     "win_rate": 11.3,
     "stop_rate": 64.5,
     "avg_r_triggered": -0.146,
     "expectancy_r": -0.122
    }
   ],
   "regime": [
    {
     "label": "חיובי",
     "n": 25,
     "trigger_rate": 84.0,
     "win_rate": 23.8,
     "stop_rate": 57.1,
     "avg_r_triggered": 0.302,
     "expectancy_r": 0.254
    },
    {
     "label": "נייטרלי",
     "n": 261,
     "trigger_rate": 77.0,
     "win_rate": 18.4,
     "stop_rate": 59.7,
     "avg_r_triggered": 0.061,
     "expectancy_r": 0.047
    }
   ],
   "weekday": [
    {
     "label": "שני",
     "n": 72,
     "trigger_rate": 75.0,
     "win_rate": 29.6,
     "stop_rate": 53.7,
     "avg_r_triggered": 0.349,
     "expectancy_r": 0.262
    },
    {
     "label": "שלישי",
     "n": 55,
     "trigger_rate": 76.4,
     "win_rate": 21.4,
     "stop_rate": 52.4,
     "avg_r_triggered": 0.296,
     "expectancy_r": 0.226
    },
    {
     "label": "רביעי",
     "n": 58,
     "trigger_rate": 79.3,
     "win_rate": 13.0,
     "stop_rate": 67.4,
     "avg_r_triggered": -0.162,
     "expectancy_r": -0.128
    },
    {
     "label": "חמישי",
     "n": 56,
     "trigger_rate": 85.7,
     "win_rate": 18.8,
     "stop_rate": 60.4,
     "avg_r_triggered": 0.104,
     "expectancy_r": 0.089
    },
    {
     "label": "שישי",
     "n": 45,
     "trigger_rate": 71.1,
     "win_rate": 6.2,
     "stop_rate": 65.6,
     "avg_r_triggered": -0.322,
     "expectancy_r": -0.229
    }
   ],
   "half_year": [
    {
     "label": "2026-H2",
     "n": 286,
     "trigger_rate": 77.6,
     "win_rate": 18.9,
     "stop_rate": 59.5,
     "avg_r_triggered": 0.083,
     "expectancy_r": 0.065
    }
   ]
  },
  "exits": {
   "stopped_then_reached_2r_pct": 9.8,
   "stopped_then_reached_1r_pct": 40.9,
   "triggered_reached_1r_pct": 64.0,
   "triggered_reached_1_5r_pct": 48.2,
   "triggered_reached_2r_pct": 34.2,
   "triggered_reached_3r_pct": 18.0,
   "median_mae_window_r": -1.415
  },
  "monthly": [
   {
    "month": "2026-08",
    "picks": 26,
    "triggered": 21,
    "wins": 6,
    "pnl_usd": 436.59,
    "avg_r": 0.279
   },
   {
    "month": "2026-09",
    "picks": 20,
    "triggered": 16,
    "wins": 1,
    "pnl_usd": -228.33,
    "avg_r": -0.169
   },
   {
    "month": "2026-10",
    "picks": 23,
    "triggered": 19,
    "wins": 4,
    "pnl_usd": 391.86,
    "avg_r": 0.27
   },
   {
    "month": "2026-11",
    "picks": 21,
    "triggered": 17,
    "wins": 1,
    "pnl_usd": -469.42,
    "avg_r": -0.288
   }
  ],
  "equity": [
   {
    "date": "2026-08-03",
    "equity": 104.92
   },
   {
    "date": "2026-08-04",
    "equity": 374.56
   },
   {
    "date": "2026-08-05",
    "equity": 481.44
   },
   {
    "date": "2026-08-07",
    "equity": 648.18
   },
   {
    "date": "2026-08-10",
    "equity": 555.82
   },
   {
    "date": "2026-08-11",
    "equity": 496.42
   },
   {
    "date": "2026-08-13",
    "equity": 742.03
   },
   {
    "date": "2026-08-14",
    "equity": 587.43
   },
   {
    "date": "2026-08-17",
    "equity": 622.51
   },
   {
    "date": "2026-08-18",
    "equity": 522.31
   },
   {
    "date": "2026-08-20",
    "equity": 432.31
   },
   {
    "date": "2026-08-21",
    "equity": 311.63
   },
   {
    "date": "2026-08-24",
    "equity": 515.96
   },
   {
    "date": "2026-08-25",
    "equity": 400.98
   },
   {
    "date": "2026-08-26",
    "equity": 333.66
   },
   {
    "date": "2026-08-27",
    "equity": 258.91
   },
   {
    "date": "2026-08-31",
    "equity": 436.59
   },
   {
    "date": "2026-09-01",
    "equity": 436.59
   },
   {
    "date": "2026-09-02",
    "equity": 378.81
   },
   {
    "date": "2026-09-08",
    "equity": 307.55
   },
   {
    "date": "2026-09-09",
    "equity": 391.4
   },
   {
    "date": "2026-09-10",
    "equity": 359.27
   },
   {
    "date": "2026-09-11",
    "equity": 180.78
   },
   {
    "date": "2026-09-14",
    "equity": 195.14
   },
   {
    "date": "2026-09-23",
    "equity": 99.19
   },
   {
    "date": "2026-09-24",
    "equity": 419.56
   },
   {
    "date": "2026-09-25",
    "equity": 383.19
   },
   {
    "date": "2026-09-29",
    "equity": 298.87
   },
   {
    "date": "2026-09-30",
    "equity": 208.26
   },
   {
    "date": "2026-10-02",
    "equity": 137.02
   },
   {
    "date": "2026-10-05",
    "equity": 346.79
   },
   {
    "date": "2026-10-06",
    "equity": 569.12
   },
   {
    "date": "2026-10-07",
    "equity": 472.65
   },
   {
    "date": "2026-10-09",
    "equity": 357.62
   },
   {
    "date": "2026-10-13",
    "equity": 476.94
   },
   {
    "date": "2026-10-15",
    "equity": 377.54
   },
   {
    "date": "2026-10-20",
    "equity": 486.57
   },
   {
    "date": "2026-10-21",
    "equity": 397.46
   },
   {
    "date": "2026-10-22",
    "equity": 592.9
   },
   {
    "date": "2026-10-23",
    "equity": 526.57
   },
   {
    "date": "2026-10-26",
    "equity": 630.84
   },
   {
    "date": "2026-10-29",
    "equity": 675.95
   },
   {
    "date": "2026-10-30",
    "equity": 600.12
   },
   {
    "date": "2026-11-02",
    "equity": 600.12
   },
   {
    "date": "2026-11-04",
    "equity": 490.96
   },
   {
    "date": "2026-11-05",
    "equity": 748.74
   },
   {
    "date": "2026-11-06",
    "equity": 748.74
   },
   {
    "date": "2026-11-10",
    "equity": 660.42
   },
   {
    "date": "2026-11-11",
    "equity": 675.23
   },
   {
    "date": "2026-11-12",
    "equity": 484.81
   },
   {
    "date": "2026-11-13",
    "equity": 688.39
   },
   {
    "date": "2026-11-18",
    "equity": 519.65
   },
   {
    "date": "2026-11-19",
    "equity": 383.74
   },
   {
    "date": "2026-11-23",
    "equity": 242.79
   },
   {
    "date": "2026-11-30",
    "equity": 130.7
   }
  ],
  "days_failed": 0,
  "caveats": [
   "רשימת המניות היא של היום (הטיית שורדים: מניות שנמחקו לא נבדקו).",
   "חדשות Yahoo אינן זמינות היסטורית: הקטליזטורים בבקטסט מבוססים רק על דיווחי SEC.",
   "אימות המחיר ב-09:06 נעשה מנר Alpaca ולא מ-Yahoo.",
   "התוצאות בדולרים מניחות מילוי במחיר הכניסה (או בפתיחה אם נפתח מעליו) ועמלות לפי cost_pct."
  ],
  "range": {
   "from": "2026-08-03",
   "to": "2026-11-30",
   "days": 84
  },
  "strategy": "1047b2c6a4",
  "rule": "כניסה בפריצת שיא הבוקר עד 10:30; סטופ 0.5×ATR; יעד 3.0R; יציאה עד 16:00; פער 4.0–10.0%; נפח בוקר עד 25.0% מהממוצע"
 }
};
