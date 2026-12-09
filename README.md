# Nasdaq Pre-Trading Agent

Autonomous pre-market scanner for Nasdaq stocks: final buy recommendations by 09:20 New York time,
in a Chrome dashboard (GitHub Pages) and on Telegram. Free data sources only. Runs in GitHub Actions.

* Full guide (Hebrew): [docs/guide.html](docs/guide.html) – what it does, install, changes, full prompt
* Install (Windows 11): double-click `install.bat`, then `setup_trigger.bat` (precise start times via cron-job.org)
* Demo without keys: `python -m agent.main demo` then open `docs/index.html?demo=1`

## Dashboard tabs

| Tab | What it shows |
|---|---|
| היום (Today) | Live status of every stage, then the final recommendations (and the parallel-trial picks) |
| יומן תוצאות (Results journal) | Every trading day; **a cumulative table of all recommendations so far** with the full plan, the real outcome and whether the forecast was right; checked-but-not-recommended stocks; the parallel trial vs the official picks |
| בקטסט שנתיים (2-year back-test) | Full back-test of the current rule over the last 500 trading days |
| מודל חיזוי (Prediction model) | Walk-forward comparison of prediction models over the last two years |

Money colors: every dollar profit is shown in **bold green** and every dollar loss in **bold red**
(profit per share, profit at target, estimated loss at the stop, max drawdown, and every profit/loss field by its sign).

In the cumulative table, each row starts with a check box. "Delete selected" hides those rows in that table,
in that browser only (kept in the browser's local storage; "Restore" brings them back). The data and the totals do not change.

## Schedule (New York time)

* 07:05 – the morning run starts (cron-job.org, PC backup, GitHub cron as fallback); recommendations by 09:06–09:16, never after 09:20
* 17:40 – evening journal: outcome of the day's picks, the checked stocks and the trial; missed days are filled in automatically

Change history: [CHANGELOG.md](CHANGELOG.md). Full prompt: [AGENT_PROMPT.md](AGENT_PROMPT.md).

Not investment advice.
