"""Live status shown in the browser: one entry per stage of the morning run."""
from __future__ import annotations

import os
import traceback

from .util import now_ny

MORNING_STAGES = [
    ("wake", "בדיקת יום מסחר ושעון", 1),
    ("universe", "בניית רשימת מניות נאסד\"ק", 2),
    ("daily", "היסטוריה יומית של שנתיים", 6),
    ("library", "ספריית בקרי פער ולמידת המודל", 9),
    ("regime", "מצב השוק", 8),
    ("scan1", "סריקה 1", 4),
    ("scan2", "סריקה 2", 4),
    ("scan3", "סריקה סופית", 4),
    ("catalyst", "ניתוח קטליזטורים וחדשות", 5),
    ("history", "ניתוח היסטורי ומבנה הבוקר", 6),
    ("quote", "אימות מחיר עדכני (Yahoo)", 3),
    ("score", "דירוג", 9),
    ("plan", "מחיר כניסה, יעד וסטופ", 10),
    ("mc", "סימולציית מונטה קרלו", 11),
    ("risk", "ניהול סיכונים וכמויות", 12),
    ("publish", "פרסום לדפדפן ולטלגרם", 13),
]


class StatusBoard:
    def __init__(self, store, run_date, kind="morning", clock=None, stages=None):
        self.store = store
        self.clock = clock
        self.doc = {
            "date": run_date.isoformat(), "kind": kind,
            "run_id": os.environ.get("GITHUB_RUN_ID", "local"),
            "run_url": (f"{os.environ.get('GITHUB_SERVER_URL')}/{os.environ.get('GITHUB_REPOSITORY')}"
                        f"/actions/runs/{os.environ.get('GITHUB_RUN_ID')}") if os.environ.get("GITHUB_RUN_ID") else None,
            "overall": "running", "message": "", "started": self._now(), "updated": self._now(),
            "stages": [{"id": i, "name": n, "skill": s, "state": "pending", "started": None,
                        "ended": None, "detail": ""} for i, n, s in (stages or MORNING_STAGES)],
            "warnings": [],
        }
        self.flush()

    def _now(self):
        return (self.clock.now() if self.clock else now_ny()).isoformat(timespec="seconds")

    def _stage(self, sid):
        return next(s for s in self.doc["stages"] if s["id"] == sid)

    def flush(self):
        self.doc["updated"] = self._now()
        self.store.write({"status.json": self.doc}, msg=f"status {self.doc['overall']}")

    def start(self, sid, detail=""):
        st = self._stage(sid)
        st.update(state="running", started=self._now(), detail=detail)
        self.flush()

    def done(self, sid, detail="", state="done"):
        st = self._stage(sid)
        st.update(state=state, ended=self._now(), detail=detail or st["detail"])
        if not st["started"]:
            st["started"] = st["ended"]
        self.flush()

    def skip(self, sid, detail=""):
        self.done(sid, detail, state="skipped")

    def fail(self, sid, err: BaseException | str):
        msg = err if isinstance(err, str) else f"{type(err).__name__}: {err}"
        self.warn(f"{sid}: {msg}")
        if not isinstance(err, str):
            self.doc.setdefault("trace", traceback.format_exc()[-1500:])
        self.done(sid, msg, state="failed")

    def warn(self, msg: str):
        self.doc["warnings"].append(msg)

    def finish(self, overall: str, message: str = ""):
        self.doc["overall"] = overall
        self.doc["message"] = message
        for s in self.doc["stages"]:
            if s["state"] in ("pending", "running"):
                s["state"] = "skipped" if s["state"] == "pending" else "failed"
        self.flush()
