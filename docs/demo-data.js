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
   "trained_on": 765,
   "auc": 0.6977351916376306,
   "base_rate": 0.30718954248366015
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
    "target": 52.0,
    "stop": 47.99,
    "p_target": 20.5,
    "p_stop": 41.9,
    "profit_per_share": 2.67,
    "shares": 50,
    "position_cost": 2466.5,
    "est_loss": 67.0,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 46475390721.6362,
    "float_shares": 179186775.173,
    "avg_vol20": 8012453.2391,
    "last_price": 48.8666,
    "prev_close": 45.5339,
    "price_check": 48.8602,
    "spread_pct": 0.2,
    "pm_volume": 11705072.0,
    "pm_dollar_vol": 552042025.5001,
    "pm_vwap": 47.1626,
    "pm_high": 49.233,
    "pm_low": 45.1231,
    "gap_pct": 7.3192,
    "pm_vol_pct_avg": 146.086,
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
    "p_model": 32.549,
    "score": 50.4,
    "rank": 1,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 53.34,
    "risk_per_share": 1.3366,
    "risk_pct": 2.71,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-47.16 (VWAP)",
    "p_trigger": 92.0,
    "p_timeout": 37.6,
    "ev_r": 0.134,
    "p5_r": -1.04,
    "p95_r": 1.96,
    "neighbors_win_rate": 33.3333,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": 67.0,
    "profit_at_target": 133.5,
    "pct_of_budget": 24.7
   },
   {
    "symbol": "DCZ",
    "name": "Demo Corp DCZ Inc.",
    "sector": "Consumer Cyclical",
    "entry": 66.47,
    "target": 69.57,
    "stop": 64.92,
    "p_target": 18.9,
    "p_stop": 42.0,
    "profit_per_share": 3.1,
    "shares": 37,
    "position_cost": 2459.39,
    "est_loss": 57.35,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 36393488276.4865,
    "float_shares": 97309193.4492,
    "avg_vol20": 790273.476,
    "last_price": 65.506,
    "prev_close": 59.5771,
    "price_check": 66.3405,
    "spread_pct": 0.2,
    "pm_volume": 837578.0,
    "pm_dollar_vol": 52543208.641,
    "pm_vwap": 62.7323,
    "pm_high": 66.3405,
    "pm_low": 59.408,
    "gap_pct": 9.9517,
    "pm_vol_pct_avg": 105.9858,
    "scan_rank": 3,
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
    "p_model": 39.2046,
    "score": 40.1,
    "rank": 2,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 71.12,
    "risk_per_share": 1.5495,
    "risk_pct": 2.33,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-62.73 (VWAP)",
    "p_trigger": 94.0,
    "p_timeout": 39.1,
    "ev_r": 0.109,
    "p5_r": -1.04,
    "p95_r": 1.96,
    "neighbors_win_rate": 37.5887,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": 57.35,
    "profit_at_target": 114.7,
    "pct_of_budget": 24.6
   }
  ],
  "watchlist": [
   {
    "symbol": "DDW",
    "name": "Demo Corp DDW Inc.",
    "sector": "Financial Services",
    "entry": 150.93,
    "target": 154.47,
    "stop": 149.17,
    "p_target": 19.6,
    "p_stop": 43.5,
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
    "pm_volume": 1496891.0,
    "pm_dollar_vol": 216586923.6266,
    "pm_vwap": 144.6912,
    "pm_high": 150.6314,
    "pm_low": 138.6168,
    "gap_pct": 6.9323,
    "pm_vol_pct_avg": 83.7379,
    "scan_rank": 4,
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
    "vol_trend": 1.1727,
    "mins_since_pm_high": 3,
    "strength": 8.0,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 42.8991,
    "score": 57.9,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 156.23,
    "risk_per_share": 1.7669,
    "risk_pct": 1.17,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-144.69 (VWAP)",
    "p_trigger": 96.0,
    "p_timeout": 36.9,
    "ev_r": 0.06,
    "p5_r": -1.09,
    "p95_r": 1.93,
    "neighbors_win_rate": 36.8056,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.06R)"
   },
   {
    "symbol": "DDZ",
    "name": "Demo Corp DDZ Inc.",
    "sector": "Healthcare",
    "entry": 55.48,
    "target": 56.8,
    "stop": 54.83,
    "p_target": 19.4,
    "p_stop": 44.3,
    "profit_per_share": null,
    "shares": null,
    "position_cost": null,
    "est_loss": null,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 11179715959.1147,
    "float_shares": 265485825.8724,
    "avg_vol20": 3096963.0877,
    "last_price": 55.1736,
    "prev_close": 49.0422,
    "price_check": 55.3738,
    "spread_pct": 0.2,
    "pm_volume": 4156550.0,
    "pm_dollar_vol": 216928114.6683,
    "pm_vwap": 52.1895,
    "pm_high": 55.3738,
    "pm_low": 48.9188,
    "gap_pct": 12.5022,
    "pm_vol_pct_avg": 134.2137,
    "scan_rank": 2,
    "catalyst_type": "דילול/הנפקה",
    "catalyst_score": 1.0,
    "catalyst_headline": "DDZ reports record quarterly revenue, raises guidance",
    "catalyst_time": "2026-11-30T16:00:00-05:00",
    "filings_forms": "424B5",
    "dilution_flag": true,
    "catalyst_source": "rules",
    "atr14": 1.8721,
    "atr_pct": 3.8174,
    "above_ma20": false,
    "above_ma50": false,
    "above_ma200": false,
    "dist_52w_high_pct": 40.7803,
    "ret_5d_pct": -7.6769,
    "prev_high": 51.3652,
    "n_gaps_2y": 18,
    "gap_cont_rate": 22.2222,
    "gap_fill_rate": 0.0,
    "avg_open_to_high_pct": 1.4969,
    "avg_open_to_low_pct": -2.1568,
    "short_vol_ratio": 0.373,
    "short_pct_float": 0.0232,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.0421,
    "higher_lows": true,
    "vol_trend": 0.8308,
    "mins_since_pm_high": 2,
    "strength": 8.5,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 62.1595,
    "score": 18.3,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 57.45,
    "risk_per_share": 0.6552,
    "risk_pct": 1.18,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-52.19 (VWAP)",
    "p_trigger": 96.6667,
    "p_timeout": 36.3,
    "ev_r": 0.056,
    "p5_r": -1.09,
    "p95_r": 1.95,
    "neighbors_win_rate": 39.3103,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.06R) · דילול/הנפקה"
   },
   {
    "symbol": "DAH",
    "name": "Demo Corp DAH Inc.",
    "sector": "Industrials",
    "entry": 19.4,
    "target": 20.28,
    "stop": 18.96,
    "p_target": 15.3,
    "p_stop": 39.2,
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
    "pm_volume": 2672019.0,
    "pm_dollar_vol": 49976400.769,
    "pm_vwap": 18.7036,
    "pm_high": 19.3596,
    "pm_low": 18.3158,
    "gap_pct": 4.3631,
    "pm_vol_pct_avg": 119.3738,
    "scan_rank": 5,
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
    "p_model": 29.5202,
    "score": 9.5,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 20.71,
    "risk_per_share": 0.4388,
    "risk_pct": 2.26,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-18.70 (VWAP)",
    "p_trigger": 92.0,
    "p_timeout": 45.5,
    "ev_r": 0.092,
    "p5_r": -1.04,
    "p95_r": 1.96,
    "neighbors_win_rate": 31.8841,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.09R) · דילול/הנפקה"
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
  "started": "2026-12-01T04:32:20-05:00",
  "updated": "2026-12-01T04:32:57-05:00",
  "stages": [
   {
    "id": "prep",
    "name": "הכנת נתונים: רשימה, היסטוריה, ספרייה",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T04:32:20-05:00",
    "ended": "2026-12-01T04:32:50-05:00",
    "detail": "240 מניות; ספרייה: 868 בקרי פער"
   },
   {
    "id": "day1",
    "name": "יום 1",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T04:32:50-05:00",
    "ended": "2026-12-01T04:32:51-05:00",
    "detail": "2026-11-23: 3 המלצות, 1 הופעלו, P&L $+25"
   },
   {
    "id": "day2",
    "name": "יום 2",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T04:32:51-05:00",
    "ended": "2026-12-01T04:32:52-05:00",
    "detail": "2026-11-24: 0 המלצות, 0 הופעלו, P&L $+0"
   },
   {
    "id": "day3",
    "name": "יום 3",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T04:32:52-05:00",
    "ended": "2026-12-01T04:32:54-05:00",
    "detail": "2026-11-25: 2 המלצות, 2 הופעלו, P&L $+28"
   },
   {
    "id": "day4",
    "name": "יום 4",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T04:32:54-05:00",
    "ended": "2026-12-01T04:32:55-05:00",
    "detail": "2026-11-27: 2 המלצות, 2 הופעלו, P&L $-153"
   },
   {
    "id": "day5",
    "name": "יום 5",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T04:32:55-05:00",
    "ended": "2026-12-01T04:32:57-05:00",
    "detail": "2026-11-30: 0 המלצות, 0 הופעלו, P&L $+0"
   },
   {
    "id": "summary",
    "name": "סיכום",
    "skill": 14,
    "state": "done",
    "started": "2026-12-01T04:32:57-05:00",
    "ended": "2026-12-01T04:32:57-05:00",
    "detail": "7 המלצות, 5 הופעלו, 1 הגיעו ליעד, P&L $-100"
   }
  ],
  "warnings": []
 },
 "backtest.json": {
  "generated_at": "2026-12-01T04:32:57-05:00",
  "summary": {
   "days": 5,
   "from": "2026-11-23",
   "to": "2026-11-30",
   "picks": 7,
   "triggered": 5,
   "wins": 1,
   "stops": 3,
   "win_rate": 20.0,
   "avg_predicted_p_target": 19.6,
   "avg_r": -0.278,
   "total_pnl_usd": -99.75,
   "brier": 0.144,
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
      "symbol": "DII",
      "name": "Demo Corp DII Inc.",
      "sector": "Financial Services",
      "entry": 18.68,
      "target": 19.47,
      "stop": 18.29,
      "p_target": 26.3,
      "p_stop": 39.3,
      "profit_per_share": 0.79,
      "shares": 133,
      "position_cost": 2484.44,
      "est_loss": 51.87,
      "session_close": "16:00",
      "industry": "Demo industry",
      "market_cap": 12290198102.6836,
      "float_shares": 97166836.1864,
      "avg_vol20": 5389376.7343,
      "last_price": 18.3499,
      "prev_close": 15.9467,
      "price_check": 18.0368,
      "spread_pct": null,
      "pm_volume": 3791299.0,
      "pm_dollar_vol": 64797282.9816,
      "pm_vwap": 17.0911,
      "pm_high": 18.6468,
      "pm_low": 15.7715,
      "gap_pct": 15.0699,
      "pm_vol_pct_avg": 70.3476,
      "scan_rank": 5,
      "catalyst_type": "העלאת תחזית",
      "catalyst_score": 8.0,
      "catalyst_headline": "DII reports record quarterly revenue, raises guidance",
      "catalyst_time": "2026-11-20T16:00:00-05:00",
      "filings_forms": "8-K",
      "dilution_flag": false,
      "catalyst_source": "rules",
      "atr14": 1.1268,
      "atr_pct": 7.0663,
      "above_ma20": true,
      "above_ma50": false,
      "above_ma200": false,
      "dist_52w_high_pct": 116.0354,
      "ret_5d_pct": 7.6897,
      "prev_high": 17.1849,
      "n_gaps_2y": 25,
      "gap_cont_rate": 28.0,
      "gap_fill_rate": 32.0,
      "avg_open_to_high_pct": 3.2908,
      "avg_open_to_low_pct": -4.6791,
      "short_vol_ratio": 0.417,
      "short_pct_float": 0.1012,
      "above_vwap": true,
      "dist_from_pm_high_pct": 0.5898,
      "higher_lows": false,
      "vol_trend": 1.2053,
      "mins_since_pm_high": 56,
      "strength": 6.5,
      "qqq_gap_pct": -0.28,
      "spy_gap_pct": 0.07,
      "vix": 17.5,
      "regime": "נייטרלי",
      "regime_mult": 1.0,
      "p_model": 38.8516,
      "score": 62.5,
      "rank": 1,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 19.87,
      "risk_per_share": 0.3944,
      "risk_pct": 2.11,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-17.09 (VWAP)",
      "p_trigger": 92.0,
      "p_timeout": 34.4,
      "ev_r": 0.282,
      "p5_r": -1.05,
      "p95_r": 1.98,
      "neighbors_win_rate": 37.6812,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 51.87,
      "profit_at_target": 105.07,
      "pct_of_budget": 24.8,
      "outcome": {
       "triggered": false,
       "result": "no_trigger",
       "fill": null,
       "exit": null,
       "r": 0.0,
       "trigger_time": null,
       "mfe_r": null,
       "mae_r": null,
       "pnl_usd": 0.0
      }
     },
     {
      "symbol": "DEX",
      "name": "Demo Corp DEX Inc.",
      "sector": "Technology",
      "entry": 192.3,
      "target": 200.6,
      "stop": 188.14,
      "p_target": 21.2,
      "p_stop": 35.8,
      "profit_per_share": 8.3,
      "shares": 13,
      "position_cost": 2499.9,
      "est_loss": 54.08,
      "session_close": "16:00",
      "industry": "Demo industry",
      "market_cap": 48291424106.8604,
      "float_shares": 151739127.8706,
      "avg_vol20": 12845013.9415,
      "last_price": 190.106,
      "prev_close": 182.4714,
      "price_check": 191.5564,
      "spread_pct": null,
      "pm_volume": 32207977.0,
      "pm_dollar_vol": 5959681631.0764,
      "pm_vwap": 185.0374,
      "pm_high": 191.9113,
      "pm_low": 181.1715,
      "gap_pct": 4.1839,
      "pm_vol_pct_avg": 250.743,
      "scan_rank": 1,
      "catalyst_type": "FDA/רגולציה",
      "catalyst_score": 8.0,
      "catalyst_headline": "DEX announces FDA approval",
      "catalyst_time": "2026-11-20T16:00:00-05:00",
      "filings_forms": null,
      "dilution_flag": false,
      "catalyst_source": "rules",
      "atr14": 11.8599,
      "atr_pct": 6.4996,
      "above_ma20": true,
      "above_ma50": false,
      "above_ma200": false,
      "dist_52w_high_pct": 71.5053,
      "ret_5d_pct": 2.9806,
      "prev_high": 183.5311,
      "n_gaps_2y": 30,
      "gap_cont_rate": 63.3333,
      "gap_fill_rate": 6.6667,
      "avg_open_to_high_pct": 3.7197,
      "avg_open_to_low_pct": -2.9021,
      "short_vol_ratio": 0.597,
      "short_pct_float": 0.0303,
      "above_vwap": true,
      "dist_from_pm_high_pct": 0.2139,
      "higher_lows": true,
      "vol_trend": 1.0986,
      "mins_since_pm_high": 5,
      "strength": 10.0,
      "qqq_gap_pct": -0.28,
      "spy_gap_pct": 0.07,
      "vix": 17.5,
      "regime": "נייטרלי",
      "regime_mult": 1.0,
      "p_model": 35.882,
      "score": 57.9,
      "rank": 2,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 204.75,
      "risk_per_share": 4.151,
      "risk_pct": 2.16,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-185.04 (VWAP)",
      "p_trigger": 93.3333,
      "p_timeout": 43.0,
      "ev_r": 0.241,
      "p5_r": -1.05,
      "p95_r": 1.95,
      "neighbors_win_rate": 39.2857,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 54.08,
      "profit_at_target": 107.9,
      "pct_of_budget": 25.0,
      "outcome": {
       "triggered": false,
       "result": "no_trigger",
       "fill": null,
       "exit": null,
       "r": 0.0,
       "trigger_time": null,
       "mfe_r": null,
       "mae_r": null,
       "pnl_usd": 0.0
      }
     },
     {
      "symbol": "DCQ",
      "name": "Demo Corp DCQ Inc.",
      "sector": "Communication Services",
      "entry": 28.98,
      "target": 30.79,
      "stop": 28.07,
      "p_target": 17.9,
      "p_stop": 38.4,
      "profit_per_share": 1.81,
      "shares": 86,
      "position_cost": 2492.28,
      "est_loss": 78.26,
      "session_close": "16:00",
      "industry": "Demo industry",
      "market_cap": 3415935017.3071,
      "float_shares": 109436934.594,
      "avg_vol20": 3244055.7123,
      "last_price": 28.7577,
      "prev_close": 24.8665,
      "price_check": 28.6104,
      "spread_pct": null,
      "pm_volume": 2868488.0,
      "pm_dollar_vol": 76540903.2166,
      "pm_vwap": 26.6834,
      "pm_high": 28.9215,
      "pm_low": 24.7941,
      "gap_pct": 15.6483,
      "pm_vol_pct_avg": 88.4229,
      "scan_rank": 3,
      "catalyst_type": "דוח רבעוני (8-K 2.02)",
      "catalyst_score": 6.0,
      "catalyst_headline": "Results of Operations",
      "catalyst_time": "2026-11-20T16:00:00-05:00",
      "filings_forms": "8-K",
      "dilution_flag": false,
      "catalyst_source": "rules",
      "atr14": 2.5892,
      "atr_pct": 10.4123,
      "above_ma20": false,
      "above_ma50": false,
      "above_ma200": true,
      "dist_52w_high_pct": 72.0351,
      "ret_5d_pct": -13.2173,
      "prev_high": 26.7534,
      "n_gaps_2y": 35,
      "gap_cont_rate": 54.2857,
      "gap_fill_rate": 14.2857,
      "avg_open_to_high_pct": 3.9823,
      "avg_open_to_low_pct": -3.5966,
      "short_vol_ratio": 0.436,
      "short_pct_float": 0.0851,
      "above_vwap": true,
      "dist_from_pm_high_pct": 0.5693,
      "higher_lows": true,
      "vol_trend": 0.908,
      "mins_since_pm_high": 6,
      "strength": 8.5,
      "qqq_gap_pct": -0.28,
      "spy_gap_pct": 0.07,
      "vix": 17.5,
      "regime": "נייטרלי",
      "regime_mult": 1.0,
      "p_model": 27.0539,
      "score": 41.4,
      "rank": 3,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 31.7,
      "risk_per_share": 0.9062,
      "risk_pct": 3.13,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-26.68 (VWAP)",
      "p_trigger": 93.3333,
      "p_timeout": 43.7,
      "ev_r": 0.146,
      "p5_r": -1.03,
      "p95_r": 1.96,
      "neighbors_win_rate": 28.5714,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 78.26,
      "profit_at_target": 155.66,
      "pct_of_budget": 24.9,
      "outcome": {
       "triggered": true,
       "result": "timeout",
       "fill": 28.98,
       "exit": 29.2718,
       "r": 0.321,
       "trigger_time": "2026-11-23T09:30:00-05:00",
       "mfe_r": 1.174,
       "mae_r": -0.641,
       "exit_time": "2026-11-23T11:00:00-05:00",
       "mfe_window_r": 1.174,
       "mae_window_r": -0.641,
       "pnl_usd": 25.12
      }
     }
    ],
    "shortlist": 10,
    "model_n": 736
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
    "shortlist": 6,
    "model_n": 743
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
    "picks": [
     {
      "symbol": "DFL",
      "name": "Demo Corp DFL Inc.",
      "sector": "Consumer Cyclical",
      "entry": 68.57,
      "target": 71.21,
      "stop": 67.24,
      "p_target": 23.7,
      "p_stop": 39.6,
      "profit_per_share": 2.64,
      "shares": 36,
      "position_cost": 2468.52,
      "est_loss": 47.88,
      "session_close": "16:00",
      "industry": "Demo industry",
      "market_cap": 5901690186.7045,
      "float_shares": 98251990.9741,
      "avg_vol20": 1082039.9749,
      "last_price": 67.1982,
      "prev_close": 59.9304,
      "price_check": 68.2827,
      "spread_pct": null,
      "pm_volume": 891659.0,
      "pm_dollar_vol": 56932217.785,
      "pm_vwap": 63.8498,
      "pm_high": 68.4289,
      "pm_low": 59.779,
      "gap_pct": 12.127,
      "pm_vol_pct_avg": 82.4054,
      "scan_rank": 5,
      "catalyst_type": "FDA/רגולציה",
      "catalyst_score": 8.0,
      "catalyst_headline": "DFL announces FDA approval",
      "catalyst_time": "2026-11-24T16:00:00-05:00",
      "filings_forms": null,
      "dilution_flag": false,
      "catalyst_source": "rules",
      "atr14": 3.777,
      "atr_pct": 6.3023,
      "above_ma20": true,
      "above_ma50": false,
      "above_ma200": false,
      "dist_52w_high_pct": 170.4241,
      "ret_5d_pct": 8.8216,
      "prev_high": 62.2569,
      "n_gaps_2y": 17,
      "gap_cont_rate": 41.1765,
      "gap_fill_rate": 17.6471,
      "avg_open_to_high_pct": 2.126,
      "avg_open_to_low_pct": -3.4823,
      "short_vol_ratio": 0.385,
      "short_pct_float": 0.2932,
      "above_vwap": true,
      "dist_from_pm_high_pct": 0.353,
      "higher_lows": true,
      "vol_trend": 0.9823,
      "mins_since_pm_high": 3,
      "strength": 8.5,
      "qqq_gap_pct": -0.49,
      "spy_gap_pct": -0.1,
      "vix": 17.5,
      "regime": "נייטרלי",
      "regime_mult": 1.0,
      "p_model": 46.2521,
      "score": 67.2,
      "rank": 1,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 72.53,
      "risk_per_share": 1.322,
      "risk_pct": 1.93,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-63.85 (VWAP)",
      "p_trigger": 95.3333,
      "p_timeout": 36.7,
      "ev_r": 0.214,
      "p5_r": -1.05,
      "p95_r": 1.93,
      "neighbors_win_rate": 44.7552,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 47.88,
      "profit_at_target": 95.04,
      "pct_of_budget": 24.7,
      "outcome": {
       "triggered": true,
       "result": "target",
       "fill": 68.5912,
       "exit": 71.21,
       "r": 1.969,
       "trigger_time": "2026-11-25T09:30:00-05:00",
       "mfe_r": 2.105,
       "mae_r": -0.087,
       "exit_time": "2026-11-25T10:18:00-05:00",
       "mfe_window_r": 2.633,
       "mae_window_r": -0.087,
       "pnl_usd": 94.28
      }
     },
     {
      "symbol": "DHQ",
      "name": "Demo Corp DHQ Inc.",
      "sector": "Healthcare",
      "entry": 21.38,
      "target": 22.31,
      "stop": 20.91,
      "p_target": 20.9,
      "p_stop": 42.3,
      "profit_per_share": 0.93,
      "shares": 116,
      "position_cost": 2480.08,
      "est_loss": 54.52,
      "session_close": "16:00",
      "industry": "Demo industry",
      "market_cap": 10983582550.9958,
      "float_shares": 242241135.9721,
      "avg_vol20": 3730225.8803,
      "last_price": 20.909,
      "prev_close": 17.9274,
      "price_check": 21.2584,
      "spread_pct": null,
      "pm_volume": 2690711.0,
      "pm_dollar_vol": 51280062.7687,
      "pm_vwap": 19.0582,
      "pm_high": 21.3363,
      "pm_low": 17.9053,
      "gap_pct": 16.6317,
      "pm_vol_pct_avg": 72.1327,
      "scan_rank": 4,
      "catalyst_type": "FDA/רגולציה",
      "catalyst_score": 8.0,
      "catalyst_headline": "DHQ announces FDA approval",
      "catalyst_time": "2026-11-24T16:00:00-05:00",
      "filings_forms": "8-K",
      "dilution_flag": false,
      "catalyst_source": "rules",
      "atr14": 1.3319,
      "atr_pct": 7.4292,
      "above_ma20": true,
      "above_ma50": true,
      "above_ma200": true,
      "dist_52w_high_pct": 65.3786,
      "ret_5d_pct": 1.6345,
      "prev_high": 17.9426,
      "n_gaps_2y": 30,
      "gap_cont_rate": 66.6667,
      "gap_fill_rate": 16.6667,
      "avg_open_to_high_pct": 4.3149,
      "avg_open_to_low_pct": -3.496,
      "short_vol_ratio": 0.51,
      "short_pct_float": 0.0647,
      "above_vwap": true,
      "dist_from_pm_high_pct": 0.6544,
      "higher_lows": true,
      "vol_trend": 0.9283,
      "mins_since_pm_high": 2,
      "strength": 8.5,
      "qqq_gap_pct": -0.49,
      "spy_gap_pct": -0.1,
      "vix": 17.5,
      "regime": "נייטרלי",
      "regime_mult": 1.0,
      "p_model": 45.2064,
      "score": 62.9,
      "rank": 2,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 22.78,
      "risk_per_share": 0.4661,
      "risk_pct": 2.18,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-19.06 (VWAP)",
      "p_trigger": 92.6667,
      "p_timeout": 36.8,
      "ev_r": 0.13,
      "p5_r": -1.05,
      "p95_r": 1.93,
      "neighbors_win_rate": 40.2878,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 54.52,
      "profit_at_target": 107.88,
      "pct_of_budget": 24.8,
      "outcome": {
       "triggered": true,
       "result": "stop",
       "fill": 21.4771,
       "exit": 20.91,
       "r": -1.207,
       "trigger_time": "2026-11-25T09:30:00-05:00",
       "mfe_r": 0.281,
       "mae_r": -1.232,
       "exit_time": "2026-11-25T09:50:00-05:00",
       "mfe_window_r": 1.492,
       "mae_window_r": -1.653,
       "pnl_usd": -65.81
      }
     }
    ],
    "shortlist": 9,
    "model_n": 748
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
      "target": 169.13,
      "stop": 154.96,
      "p_target": 15.7,
      "p_stop": 39.2,
      "profit_per_share": 9.45,
      "shares": 15,
      "position_cost": 2395.2,
      "est_loss": 70.8,
      "session_close": "13:00",
      "industry": "Demo industry",
      "market_cap": 30002568406.9192,
      "float_shares": 270770334.2923,
      "avg_vol20": 15264896.442,
      "last_price": 158.2827,
      "prev_close": 145.6906,
      "price_check": 156.4434,
      "spread_pct": null,
      "pm_volume": 14334168.0,
      "pm_dollar_vol": 2170932947.154,
      "pm_vwap": 151.4516,
      "pm_high": 159.3615,
      "pm_low": 143.9786,
      "gap_pct": 8.643,
      "pm_vol_pct_avg": 93.9028,
      "scan_rank": 3,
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
      "p_model": 14.1459,
      "score": 31.7,
      "rank": 1,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 173.85,
      "risk_per_share": 4.7244,
      "risk_pct": 2.96,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-151.45 (VWAP)",
      "p_trigger": 91.3333,
      "p_timeout": 45.1,
      "ev_r": 0.104,
      "p5_r": -1.03,
      "p95_r": 1.97,
      "neighbors_win_rate": 29.927,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 70.8,
      "profit_at_target": 141.75,
      "pct_of_budget": 24.0,
      "outcome": {
       "triggered": true,
       "result": "stop",
       "fill": 159.68,
       "exit": 154.96,
       "r": -1.0,
       "trigger_time": "2026-11-27T09:37:00-05:00",
       "mfe_r": 0.02,
       "mae_r": -1.107,
       "exit_time": "2026-11-27T10:02:00-05:00",
       "mfe_window_r": 0.02,
       "mae_window_r": -1.907,
       "pnl_usd": -70.8
      }
     },
     {
      "symbol": "DGK",
      "name": "Demo Corp DGK Inc.",
      "sector": "Technology",
      "entry": 121.14,
      "target": 126.76,
      "stop": 118.34,
      "p_target": 19.9,
      "p_stop": 43.0,
      "profit_per_share": 5.62,
      "shares": 20,
      "position_cost": 2422.8,
      "est_loss": 56.0,
      "session_close": "13:00",
      "industry": "Demo industry",
      "market_cap": 4695561102.8904,
      "float_shares": 214952590.4769,
      "avg_vol20": 1338590.0223,
      "last_price": 118.259,
      "prev_close": 103.1225,
      "price_check": 119.8081,
      "spread_pct": null,
      "pm_volume": 1279762.0,
      "pm_dollar_vol": 141317816.4334,
      "pm_vwap": 110.4251,
      "pm_high": 120.9017,
      "pm_low": 102.534,
      "gap_pct": 14.6782,
      "pm_vol_pct_avg": 95.6052,
      "scan_rank": 2,
      "catalyst_type": "ללא קטליזטור",
      "catalyst_score": 0.0,
      "catalyst_headline": null,
      "catalyst_time": null,
      "filings_forms": null,
      "dilution_flag": false,
      "catalyst_source": "rules",
      "atr14": 8.0238,
      "atr_pct": 7.7808,
      "above_ma20": false,
      "above_ma50": false,
      "above_ma200": false,
      "dist_52w_high_pct": 105.6273,
      "ret_5d_pct": -11.1377,
      "prev_high": 108.1045,
      "n_gaps_2y": 43,
      "gap_cont_rate": 60.4651,
      "gap_fill_rate": 27.907,
      "avg_open_to_high_pct": 4.7893,
      "avg_open_to_low_pct": -4.7412,
      "short_vol_ratio": 0.397,
      "short_pct_float": 0.2692,
      "above_vwap": true,
      "dist_from_pm_high_pct": 1.5895,
      "higher_lows": true,
      "vol_trend": 0.774,
      "mins_since_pm_high": 8,
      "strength": 8.5,
      "qqq_gap_pct": 0.19,
      "spy_gap_pct": -0.06,
      "vix": 17.5,
      "regime": "נייטרלי",
      "regime_mult": 1.0,
      "p_model": 30.5729,
      "score": 31.6,
      "rank": 2,
      "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
      "target2": 129.57,
      "risk_per_share": 2.8083,
      "risk_pct": 2.32,
      "stop_basis": "ATR",
      "room_to_prev_high_r": null,
      "valid_until": "10:30",
      "cancel_if": "פתיחה מתחת ל-110.43 (VWAP)",
      "p_trigger": 94.0,
      "p_timeout": 37.1,
      "ev_r": 0.113,
      "p5_r": -1.04,
      "p95_r": 1.96,
      "neighbors_win_rate": 39.7163,
      "mc_neighbors": 150,
      "mc_source": "bootstrap",
      "risk_usd": 56.0,
      "profit_at_target": 112.4,
      "pct_of_budget": 24.2,
      "outcome": {
       "triggered": true,
       "result": "stop",
       "fill": 122.4663,
       "exit": 118.34,
       "r": -1.474,
       "trigger_time": "2026-11-27T09:30:00-05:00",
       "mfe_r": 1.162,
       "mae_r": -1.498,
       "exit_time": "2026-11-27T10:43:00-05:00",
       "mfe_window_r": 1.162,
       "mae_window_r": -2.381,
       "pnl_usd": -82.54
      }
     }
    ],
    "shortlist": 6,
    "model_n": 756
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
    "shortlist": 8,
    "model_n": 761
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
    "detail": "868 בקרי פער בספרייה; מודל אומן על 765 עסקאות, AUC 0.70"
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
    "detail": "נסרקו 158 מניות עם מסחר בבוקר; 3 עברו סינון; ברשימה הקצרה 3 (נתונים עד 07:29)"
   },
   {
    "id": "scan2",
    "name": "סריקה 2",
    "skill": 4,
    "state": "done",
    "started": "2026-12-01T08:20:00-05:00",
    "ended": "2026-12-01T08:20:00-05:00",
    "detail": "נסרקו 158 מניות עם מסחר בבוקר; 4 עברו סינון; ברשימה הקצרה 4 (נתונים עד 08:04)"
   },
   {
    "id": "scan3",
    "name": "סריקה סופית",
    "skill": 4,
    "state": "done",
    "started": "2026-12-01T09:01:00-05:00",
    "ended": "2026-12-01T09:01:00-05:00",
    "detail": "נסרקו 159 מניות עם מסחר בבוקר; 5 עברו סינון; ברשימה הקצרה 5 (נתונים עד 08:45)"
   },
   {
    "id": "catalyst",
    "name": "ניתוח קטליזטורים וחדשות",
    "skill": 5,
    "state": "done",
    "started": "2026-12-01T09:01:40-05:00",
    "ended": "2026-12-01T09:01:40-05:00",
    "detail": "נותחו 5 מניות (מקור: rules)"
   },
   {
    "id": "history",
    "name": "ניתוח היסטורי ומבנה הבוקר",
    "skill": 6,
    "state": "done",
    "started": "2026-12-01T09:02:40-05:00",
    "ended": "2026-12-01T09:02:40-05:00",
    "detail": "5 מניות; 0 בעצירת מסחר"
   },
   {
    "id": "quote",
    "name": "אימות מחיר עדכני (Yahoo)",
    "skill": 3,
    "state": "done",
    "started": "2026-12-01T09:06:00-05:00",
    "ended": "2026-12-01T09:06:00-05:00",
    "detail": "התקבל מחיר עדכני ל-5/5 מניות"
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
    "detail": "5/5 תוכניות בתוך מגבלת הסיכון"
   },
   {
    "id": "mc",
    "name": "סימולציית מונטה קרלו",
    "skill": 11,
    "state": "done",
    "started": "2026-12-01T09:06:40-05:00",
    "ended": "2026-12-01T09:06:40-05:00",
    "detail": "5 מניות; 10,000 מסלולים למניה"
   },
   {
    "id": "risk",
    "name": "ניהול סיכונים וכמויות",
    "skill": 12,
    "state": "done",
    "started": "2026-12-01T09:07:00-05:00",
    "ended": "2026-12-01T09:07:00-05:00",
    "detail": "2 המלצות; סך עלות $4,926; סך סיכון $124"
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
   "trained_on": 765,
   "auc": 0.6977351916376306,
   "base_rate": 0.30718954248366015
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
    "target": 52.0,
    "stop": 47.99,
    "p_target": 20.5,
    "p_stop": 41.9,
    "profit_per_share": 2.67,
    "shares": 50,
    "position_cost": 2466.5,
    "est_loss": 67.0,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 46475390721.6362,
    "float_shares": 179186775.173,
    "avg_vol20": 8012453.2391,
    "last_price": 48.8666,
    "prev_close": 45.5339,
    "price_check": 48.8602,
    "spread_pct": 0.2,
    "pm_volume": 11705072.0,
    "pm_dollar_vol": 552042025.5001,
    "pm_vwap": 47.1626,
    "pm_high": 49.233,
    "pm_low": 45.1231,
    "gap_pct": 7.3192,
    "pm_vol_pct_avg": 146.086,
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
    "p_model": 32.549,
    "score": 50.4,
    "rank": 1,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 53.34,
    "risk_per_share": 1.3366,
    "risk_pct": 2.71,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-47.16 (VWAP)",
    "p_trigger": 92.0,
    "p_timeout": 37.6,
    "ev_r": 0.134,
    "p5_r": -1.04,
    "p95_r": 1.96,
    "neighbors_win_rate": 33.3333,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": 67.0,
    "profit_at_target": 133.5,
    "pct_of_budget": 24.7
   },
   {
    "symbol": "DCZ",
    "name": "Demo Corp DCZ Inc.",
    "sector": "Consumer Cyclical",
    "entry": 66.47,
    "target": 69.57,
    "stop": 64.92,
    "p_target": 18.9,
    "p_stop": 42.0,
    "profit_per_share": 3.1,
    "shares": 37,
    "position_cost": 2459.39,
    "est_loss": 57.35,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 36393488276.4865,
    "float_shares": 97309193.4492,
    "avg_vol20": 790273.476,
    "last_price": 65.506,
    "prev_close": 59.5771,
    "price_check": 66.3405,
    "spread_pct": 0.2,
    "pm_volume": 837578.0,
    "pm_dollar_vol": 52543208.641,
    "pm_vwap": 62.7323,
    "pm_high": 66.3405,
    "pm_low": 59.408,
    "gap_pct": 9.9517,
    "pm_vol_pct_avg": 105.9858,
    "scan_rank": 3,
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
    "p_model": 39.2046,
    "score": 40.1,
    "rank": 2,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 71.12,
    "risk_per_share": 1.5495,
    "risk_pct": 2.33,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-62.73 (VWAP)",
    "p_trigger": 94.0,
    "p_timeout": 39.1,
    "ev_r": 0.109,
    "p5_r": -1.04,
    "p95_r": 1.96,
    "neighbors_win_rate": 37.5887,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": 57.35,
    "profit_at_target": 114.7,
    "pct_of_budget": 24.6
   }
  ],
  "watchlist": [
   {
    "symbol": "DDW",
    "name": "Demo Corp DDW Inc.",
    "sector": "Financial Services",
    "entry": 150.93,
    "target": 154.47,
    "stop": 149.17,
    "p_target": 19.6,
    "p_stop": 43.5,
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
    "pm_volume": 1496891.0,
    "pm_dollar_vol": 216586923.6266,
    "pm_vwap": 144.6912,
    "pm_high": 150.6314,
    "pm_low": 138.6168,
    "gap_pct": 6.9323,
    "pm_vol_pct_avg": 83.7379,
    "scan_rank": 4,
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
    "vol_trend": 1.1727,
    "mins_since_pm_high": 3,
    "strength": 8.0,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 42.8991,
    "score": 57.9,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 156.23,
    "risk_per_share": 1.7669,
    "risk_pct": 1.17,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-144.69 (VWAP)",
    "p_trigger": 96.0,
    "p_timeout": 36.9,
    "ev_r": 0.06,
    "p5_r": -1.09,
    "p95_r": 1.93,
    "neighbors_win_rate": 36.8056,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.06R)"
   },
   {
    "symbol": "DDZ",
    "name": "Demo Corp DDZ Inc.",
    "sector": "Healthcare",
    "entry": 55.48,
    "target": 56.8,
    "stop": 54.83,
    "p_target": 19.4,
    "p_stop": 44.3,
    "profit_per_share": null,
    "shares": null,
    "position_cost": null,
    "est_loss": null,
    "session_close": "16:00",
    "industry": "Demo industry",
    "market_cap": 11179715959.1147,
    "float_shares": 265485825.8724,
    "avg_vol20": 3096963.0877,
    "last_price": 55.1736,
    "prev_close": 49.0422,
    "price_check": 55.3738,
    "spread_pct": 0.2,
    "pm_volume": 4156550.0,
    "pm_dollar_vol": 216928114.6683,
    "pm_vwap": 52.1895,
    "pm_high": 55.3738,
    "pm_low": 48.9188,
    "gap_pct": 12.5022,
    "pm_vol_pct_avg": 134.2137,
    "scan_rank": 2,
    "catalyst_type": "דילול/הנפקה",
    "catalyst_score": 1.0,
    "catalyst_headline": "DDZ reports record quarterly revenue, raises guidance",
    "catalyst_time": "2026-11-30T16:00:00-05:00",
    "filings_forms": "424B5",
    "dilution_flag": true,
    "catalyst_source": "rules",
    "atr14": 1.8721,
    "atr_pct": 3.8174,
    "above_ma20": false,
    "above_ma50": false,
    "above_ma200": false,
    "dist_52w_high_pct": 40.7803,
    "ret_5d_pct": -7.6769,
    "prev_high": 51.3652,
    "n_gaps_2y": 18,
    "gap_cont_rate": 22.2222,
    "gap_fill_rate": 0.0,
    "avg_open_to_high_pct": 1.4969,
    "avg_open_to_low_pct": -2.1568,
    "short_vol_ratio": 0.373,
    "short_pct_float": 0.0232,
    "above_vwap": true,
    "dist_from_pm_high_pct": 0.0421,
    "higher_lows": true,
    "vol_trend": 0.8308,
    "mins_since_pm_high": 2,
    "strength": 8.5,
    "qqq_gap_pct": -0.37,
    "spy_gap_pct": 0.19,
    "vix": 17.5,
    "regime": "נייטרלי",
    "regime_mult": 1.0,
    "p_model": 62.1595,
    "score": 18.3,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 57.45,
    "risk_per_share": 0.6552,
    "risk_pct": 1.18,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-52.19 (VWAP)",
    "p_trigger": 96.6667,
    "p_timeout": 36.3,
    "ev_r": 0.056,
    "p5_r": -1.09,
    "p95_r": 1.95,
    "neighbors_win_rate": 39.3103,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.06R) · דילול/הנפקה"
   },
   {
    "symbol": "DAH",
    "name": "Demo Corp DAH Inc.",
    "sector": "Industrials",
    "entry": 19.4,
    "target": 20.28,
    "stop": 18.96,
    "p_target": 15.3,
    "p_stop": 39.2,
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
    "pm_volume": 2672019.0,
    "pm_dollar_vol": 49976400.769,
    "pm_vwap": 18.7036,
    "pm_high": 19.3596,
    "pm_low": 18.3158,
    "gap_pct": 4.3631,
    "pm_vol_pct_avg": 119.3738,
    "scan_rank": 5,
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
    "p_model": 29.5202,
    "score": 9.5,
    "rank": null,
    "entry_trigger": "פריצת שיא הבוקר (Buy Stop)",
    "target2": 20.71,
    "risk_per_share": 0.4388,
    "risk_pct": 2.26,
    "stop_basis": "ATR",
    "room_to_prev_high_r": null,
    "valid_until": "10:30",
    "cancel_if": "פתיחה מתחת ל-18.70 (VWAP)",
    "p_trigger": 92.0,
    "p_timeout": 45.5,
    "ev_r": 0.092,
    "p5_r": -1.04,
    "p95_r": 1.96,
    "neighbors_win_rate": 31.8841,
    "mc_neighbors": 150,
    "mc_source": "bootstrap",
    "risk_usd": null,
    "profit_at_target": null,
    "pct_of_budget": null,
    "skip_reason": "תוחלת נמוכה (0.09R) · דילול/הנפקה"
   }
  ],
  "provider": "demo"
 },
 "backtest_full/progress.json": {
  "from": "2026-09-01",
  "to": "2026-11-30",
  "total_days": 63,
  "done_days": 63,
  "state": "done",
  "updated": "2026-12-01T04:31:20-05:00",
  "started": "2026-12-01T04:27:21-05:00",
  "run_url": null,
  "message": "הבקטסט המלא הסתיים",
  "warnings": [],
  "current_day": "2026-11-30",
  "eta_minutes": 0
 },
 "backtest_full/summary.json": {
  "generated_at": "2026-12-01T04:31:20-05:00",
  "headline": {
   "trading_days": 63,
   "days_with_picks": 42,
   "candidates": 438,
   "picks": 68,
   "triggered": 56,
   "trigger_rate": 82.4,
   "wins": 15,
   "stops": 19,
   "timeouts": 22,
   "win_rate": 26.8,
   "avg_r_triggered": 0.206,
   "expectancy_r_per_pick": 0.169,
   "profit_factor": 1.472,
   "total_pnl_usd": 671.93,
   "max_drawdown_usd": -353.5,
   "best_day_usd": 248.63,
   "worst_day_usd": -105.35,
   "avg_predicted_p_target": 20.061,
   "avg_predicted_p_trigger": 88.069
  },
  "baselines": [
   {
    "label": "ההמלצות של הסוכן",
    "n": 68,
    "trigger_rate": 82.4,
    "win_rate": 26.8,
    "stop_rate": 33.9,
    "avg_r_triggered": 0.206,
    "expectancy_r": 0.169,
    "key": "picks"
   },
   {
    "label": "כל המועמדים ברשימה הקצרה (בלי בחירה)",
    "n": 438,
    "trigger_rate": 85.8,
    "win_rate": 24.5,
    "stop_rate": 38.0,
    "avg_r_triggered": 0.101,
    "expectancy_r": 0.087,
    "key": "all"
   },
   {
    "label": "הפער הגדול ביותר בכל יום",
    "n": 63,
    "trigger_rate": 93.7,
    "win_rate": 32.2,
    "stop_rate": 32.2,
    "avg_r_triggered": 0.311,
    "expectancy_r": 0.291,
    "key": "top_gap"
   }
  ],
  "variants": [
   {
    "label": "עד 5 לפי ציון (הכלל הנוכחי)",
    "n": 68,
    "trigger_rate": 82.4,
    "win_rate": 26.8,
    "stop_rate": 33.9,
    "avg_r_triggered": 0.206,
    "expectancy_r": 0.169,
    "key": "score"
   },
   {
    "label": "עד 5 לפי ציון × הסתברות הפעלה",
    "n": 68,
    "trigger_rate": 82.4,
    "win_rate": 26.8,
    "stop_rate": 33.9,
    "avg_r_triggered": 0.206,
    "expectancy_r": 0.169,
    "key": "score_trig"
   },
   {
    "label": "עד 5 לפי תוחלת × הסתברות הפעלה",
    "n": 68,
    "trigger_rate": 82.4,
    "win_rate": 26.8,
    "stop_rate": 33.9,
    "avg_r_triggered": 0.206,
    "expectancy_r": 0.169,
    "key": "ev_trig"
   },
   {
    "label": "עד 5 לפי ציון, רק אם הסתברות הפעלה ≥ 50%",
    "n": 67,
    "trigger_rate": 82.1,
    "win_rate": 27.3,
    "stop_rate": 32.7,
    "avg_r_triggered": 0.228,
    "expectancy_r": 0.187,
    "key": "trig50"
   },
   {
    "label": "רק המניה המובילה בכל יום",
    "n": 42,
    "trigger_rate": 83.3,
    "win_rate": 22.9,
    "stop_rate": 40.0,
    "avg_r_triggered": 0.008,
    "expectancy_r": 0.007,
    "key": "top1"
   }
  ],
  "calibration_target": [
   {
    "label": "0-10%",
    "n": 11,
    "predicted": 8.655,
    "actual": 0.0
   },
   {
    "label": "10-20%",
    "n": 317,
    "predicted": 16.036,
    "actual": 24.0
   },
   {
    "label": "20-30%",
    "n": 48,
    "predicted": 21.379,
    "actual": 33.3
   }
  ],
  "calibration_trigger": [
   {
    "label": "40-60%",
    "n": 8,
    "predicted": 50.917,
    "actual": 37.5
   },
   {
    "label": "60-80%",
    "n": 33,
    "predicted": 72.263,
    "actual": 60.6
   },
   {
    "label": "80-100%",
    "n": 397,
    "predicted": 91.54,
    "actual": 88.9
   }
  ],
  "brier": 0.188,
  "score_quintiles": [
   {
    "label": "1 (נמוך)",
    "n": 88,
    "trigger_rate": 80.7,
    "win_rate": 16.9,
    "stop_rate": 39.4,
    "avg_r_triggered": 0.042,
    "expectancy_r": 0.034
   },
   {
    "label": "2",
    "n": 87,
    "trigger_rate": 81.6,
    "win_rate": 23.9,
    "stop_rate": 45.1,
    "avg_r_triggered": 0.014,
    "expectancy_r": 0.011
   },
   {
    "label": "3",
    "n": 88,
    "trigger_rate": 84.1,
    "win_rate": 17.6,
    "stop_rate": 33.8,
    "avg_r_triggered": 0.149,
    "expectancy_r": 0.125
   },
   {
    "label": "4",
    "n": 87,
    "trigger_rate": 92.0,
    "win_rate": 22.5,
    "stop_rate": 36.2,
    "avg_r_triggered": 0.052,
    "expectancy_r": 0.047
   },
   {
    "label": "5 (גבוה)",
    "n": 88,
    "trigger_rate": 90.9,
    "win_rate": 40.0,
    "stop_rate": 36.2,
    "avg_r_triggered": 0.237,
    "expectancy_r": 0.215
   }
  ],
  "score_r_spearman": 0.032,
  "by": {
   "gap": [
    {
     "label": "4-6%",
     "n": 135,
     "trigger_rate": 77.8,
     "win_rate": 17.1,
     "stop_rate": 41.9,
     "avg_r_triggered": -0.003,
     "expectancy_r": -0.003
    },
    {
     "label": "6-10%",
     "n": 162,
     "trigger_rate": 87.7,
     "win_rate": 22.5,
     "stop_rate": 39.4,
     "avg_r_triggered": 0.069,
     "expectancy_r": 0.061
    },
    {
     "label": "10-20%",
     "n": 140,
     "trigger_rate": 91.4,
     "win_rate": 32.8,
     "stop_rate": 32.8,
     "avg_r_triggered": 0.232,
     "expectancy_r": 0.212
    },
    {
     "label": "20-40%",
     "n": 1,
     "trigger_rate": 100.0,
     "win_rate": 0.0,
     "stop_rate": 100.0,
     "avg_r_triggered": -1.103,
     "expectancy_r": -1.103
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
     "n": 8,
     "trigger_rate": 50.0,
     "win_rate": 0.0,
     "stop_rate": 75.0,
     "avg_r_triggered": -0.625,
     "expectancy_r": -0.312
    },
    {
     "label": "4-6",
     "n": 22,
     "trigger_rate": 72.7,
     "win_rate": 25.0,
     "stop_rate": 43.8,
     "avg_r_triggered": 0.226,
     "expectancy_r": 0.164
    },
    {
     "label": "6-8",
     "n": 41,
     "trigger_rate": 68.3,
     "win_rate": 17.9,
     "stop_rate": 39.3,
     "avg_r_triggered": 0.106,
     "expectancy_r": 0.072
    },
    {
     "label": "8-10",
     "n": 367,
     "trigger_rate": 89.4,
     "win_rate": 25.3,
     "stop_rate": 37.2,
     "avg_r_triggered": 0.103,
     "expectancy_r": 0.092
    }
   ],
   "pm_volume": [
    {
     "label": "<10%",
     "n": 0,
     "trigger_rate": null,
     "win_rate": null,
     "stop_rate": null,
     "avg_r_triggered": null,
     "expectancy_r": null
    },
    {
     "label": "10-25%",
     "n": 0,
     "trigger_rate": null,
     "win_rate": null,
     "stop_rate": null,
     "avg_r_triggered": null,
     "expectancy_r": null
    },
    {
     "label": "25-50%",
     "n": 34,
     "trigger_rate": 76.5,
     "win_rate": 15.4,
     "stop_rate": 46.2,
     "avg_r_triggered": -0.184,
     "expectancy_r": -0.141
    },
    {
     "label": "50-100%",
     "n": 202,
     "trigger_rate": 83.7,
     "win_rate": 22.5,
     "stop_rate": 44.4,
     "avg_r_triggered": 0.034,
     "expectancy_r": 0.029
    },
    {
     "label": "100%+",
     "n": 202,
     "trigger_rate": 89.6,
     "win_rate": 27.6,
     "stop_rate": 30.9,
     "avg_r_triggered": 0.204,
     "expectancy_r": 0.183
    }
   ],
   "price": [
    {
     "label": "<$5",
     "n": 1,
     "trigger_rate": 100.0,
     "win_rate": 100.0,
     "stop_rate": 0.0,
     "avg_r_triggered": 1.889,
     "expectancy_r": 1.889
    },
    {
     "label": "$5-10",
     "n": 28,
     "trigger_rate": 78.6,
     "win_rate": 27.3,
     "stop_rate": 40.9,
     "avg_r_triggered": 0.265,
     "expectancy_r": 0.208
    },
    {
     "label": "$10-20",
     "n": 56,
     "trigger_rate": 83.9,
     "win_rate": 21.3,
     "stop_rate": 53.2,
     "avg_r_triggered": -0.232,
     "expectancy_r": -0.195
    },
    {
     "label": "$20-50",
     "n": 129,
     "trigger_rate": 86.0,
     "win_rate": 21.6,
     "stop_rate": 35.1,
     "avg_r_triggered": 0.127,
     "expectancy_r": 0.11
    },
    {
     "label": "$50+",
     "n": 224,
     "trigger_rate": 87.1,
     "win_rate": 26.2,
     "stop_rate": 35.9,
     "avg_r_triggered": 0.139,
     "expectancy_r": 0.121
    }
   ],
   "catalyst": [
    {
     "label": "FDA/רגולציה",
     "n": 57,
     "trigger_rate": 82.5,
     "win_rate": 19.1,
     "stop_rate": 38.3,
     "avg_r_triggered": 0.068,
     "expectancy_r": 0.056
    },
    {
     "label": "דוח רבעוני (8-K 2.02)",
     "n": 43,
     "trigger_rate": 88.4,
     "win_rate": 36.8,
     "stop_rate": 34.2,
     "avg_r_triggered": 0.281,
     "expectancy_r": 0.248
    },
    {
     "label": "דילול/הנפקה",
     "n": 99,
     "trigger_rate": 83.8,
     "win_rate": 24.1,
     "stop_rate": 41.0,
     "avg_r_triggered": 0.08,
     "expectancy_r": 0.067
    },
    {
     "label": "העלאת תחזית",
     "n": 69,
     "trigger_rate": 88.4,
     "win_rate": 23.0,
     "stop_rate": 41.0,
     "avg_r_triggered": -0.007,
     "expectancy_r": -0.007
    },
    {
     "label": "חוזה/שותפות",
     "n": 55,
     "trigger_rate": 80.0,
     "win_rate": 27.3,
     "stop_rate": 36.4,
     "avg_r_triggered": 0.085,
     "expectancy_r": 0.068
    },
    {
     "label": "ללא קטליזטור",
     "n": 115,
     "trigger_rate": 89.6,
     "win_rate": 22.3,
     "stop_rate": 35.9,
     "avg_r_triggered": 0.138,
     "expectancy_r": 0.124
    }
   ],
   "regime": [
    {
     "label": "חיובי",
     "n": 40,
     "trigger_rate": 85.0,
     "win_rate": 23.5,
     "stop_rate": 41.2,
     "avg_r_triggered": 0.102,
     "expectancy_r": 0.087
    },
    {
     "label": "נייטרלי",
     "n": 398,
     "trigger_rate": 85.9,
     "win_rate": 24.6,
     "stop_rate": 37.7,
     "avg_r_triggered": 0.101,
     "expectancy_r": 0.087
    }
   ],
   "weekday": [
    {
     "label": "שני",
     "n": 90,
     "trigger_rate": 82.2,
     "win_rate": 21.6,
     "stop_rate": 40.5,
     "avg_r_triggered": 0.062,
     "expectancy_r": 0.051
    },
    {
     "label": "שלישי",
     "n": 92,
     "trigger_rate": 87.0,
     "win_rate": 31.2,
     "stop_rate": 28.7,
     "avg_r_triggered": 0.216,
     "expectancy_r": 0.188
    },
    {
     "label": "רביעי",
     "n": 95,
     "trigger_rate": 86.3,
     "win_rate": 19.5,
     "stop_rate": 41.5,
     "avg_r_triggered": -0.046,
     "expectancy_r": -0.04
    },
    {
     "label": "חמישי",
     "n": 83,
     "trigger_rate": 88.0,
     "win_rate": 21.9,
     "stop_rate": 41.1,
     "avg_r_triggered": 0.102,
     "expectancy_r": 0.089
    },
    {
     "label": "שישי",
     "n": 78,
     "trigger_rate": 85.9,
     "win_rate": 28.4,
     "stop_rate": 38.8,
     "avg_r_triggered": 0.186,
     "expectancy_r": 0.16
    }
   ],
   "half_year": [
    {
     "label": "2026-H2",
     "n": 438,
     "trigger_rate": 85.8,
     "win_rate": 24.5,
     "stop_rate": 38.0,
     "avg_r_triggered": 0.101,
     "expectancy_r": 0.087
    }
   ]
  },
  "exits": {
   "stopped_then_reached_2r_pct": 1.4,
   "stopped_then_reached_1r_pct": 13.3,
   "triggered_reached_1r_pct": 49.2,
   "triggered_reached_1_5r_pct": 30.6,
   "triggered_reached_2r_pct": 19.1,
   "triggered_reached_3r_pct": 3.2,
   "median_mae_window_r": -0.849
  },
  "monthly": [
   {
    "month": "2026-09",
    "picks": 24,
    "triggered": 21,
    "wins": 8,
    "pnl_usd": 444.18,
    "avg_r": 0.438
   },
   {
    "month": "2026-10",
    "picks": 20,
    "triggered": 17,
    "wins": 6,
    "pnl_usd": 242.17,
    "avg_r": 0.156
   },
   {
    "month": "2026-11",
    "picks": 24,
    "triggered": 18,
    "wins": 1,
    "pnl_usd": -14.42,
    "avg_r": -0.018
   }
  ],
  "equity": [
   {
    "date": "2026-09-01",
    "equity": 37.07
   },
   {
    "date": "2026-09-04",
    "equity": 168.86
   },
   {
    "date": "2026-09-08",
    "equity": 388.07
   },
   {
    "date": "2026-09-09",
    "equity": 320.81
   },
   {
    "date": "2026-09-10",
    "equity": 360.9
   },
   {
    "date": "2026-09-11",
    "equity": 305.52
   },
   {
    "date": "2026-09-14",
    "equity": 392.23
   },
   {
    "date": "2026-09-15",
    "equity": 640.86
   },
   {
    "date": "2026-09-16",
    "equity": 535.51
   },
   {
    "date": "2026-09-23",
    "equity": 468.85
   },
   {
    "date": "2026-09-24",
    "equity": 428.05
   },
   {
    "date": "2026-09-25",
    "equity": 500.54
   },
   {
    "date": "2026-09-28",
    "equity": 434.2
   },
   {
    "date": "2026-09-29",
    "equity": 444.18
   },
   {
    "date": "2026-09-30",
    "equity": 444.18
   },
   {
    "date": "2026-10-05",
    "equity": 494.54
   },
   {
    "date": "2026-10-08",
    "equity": 449.9
   },
   {
    "date": "2026-10-12",
    "equity": 396.04
   },
   {
    "date": "2026-10-13",
    "equity": 352.73
   },
   {
    "date": "2026-10-16",
    "equity": 287.36
   },
   {
    "date": "2026-10-19",
    "equity": 304.13
   },
   {
    "date": "2026-10-21",
    "equity": 508.81
   },
   {
    "date": "2026-10-22",
    "equity": 435.37
   },
   {
    "date": "2026-10-23",
    "equity": 481.07
   },
   {
    "date": "2026-10-26",
    "equity": 607.67
   },
   {
    "date": "2026-10-28",
    "equity": 592.37
   },
   {
    "date": "2026-10-29",
    "equity": 686.35
   },
   {
    "date": "2026-11-02",
    "equity": 686.35
   },
   {
    "date": "2026-11-03",
    "equity": 672.72
   },
   {
    "date": "2026-11-04",
    "equity": 575.53
   },
   {
    "date": "2026-11-05",
    "equity": 510.8
   },
   {
    "date": "2026-11-06",
    "equity": 510.8
   },
   {
    "date": "2026-11-10",
    "equity": 476.24
   },
   {
    "date": "2026-11-11",
    "equity": 513.4
   },
   {
    "date": "2026-11-12",
    "equity": 586.65
   },
   {
    "date": "2026-11-13",
    "equity": 633.9
   },
   {
    "date": "2026-11-16",
    "equity": 594.72
   },
   {
    "date": "2026-11-18",
    "equity": 642.58
   },
   {
    "date": "2026-11-19",
    "equity": 593.39
   },
   {
    "date": "2026-11-23",
    "equity": 593.39
   },
   {
    "date": "2026-11-25",
    "equity": 766.73
   },
   {
    "date": "2026-11-30",
    "equity": 671.93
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
   "from": "2026-09-01",
   "to": "2026-11-30",
   "days": 63
  }
 }
};
