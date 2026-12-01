"""Where results and live status go.

* GitHub Actions: files are committed to the `data` branch of the repository,
  which the Chrome dashboard reads through the GitHub API (no caching delay).
* Local / demo: files go to ./out/data and to docs/demo-data.js so the
  dashboard can be opened straight from disk with ?demo=1.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import threading
from pathlib import Path

from .util import ROOT, log


def _json_default(o):
    if hasattr(o, "isoformat"):
        return o.isoformat()
    if hasattr(o, "item"):
        return o.item()
    return str(o)


def dumps(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, indent=1, default=_json_default)


class Store:
    _lock = threading.RLock()   # status and results may be written from two threads (watchdog)

    def __init__(self, cfg: dict, mode: str | None = None):
        self.cfg = cfg
        self.mode = mode or ("git" if os.environ.get("GITHUB_ACTIONS") == "true" else "local")
        self.branch = cfg["github"]["data_branch"]
        if self.mode == "git":
            self.dir = ROOT / ".databranch"
            self._prepare_worktree()
        else:
            self.dir = ROOT / "out" / "data"
            self.dir.mkdir(parents=True, exist_ok=True)

    # ------------------------------------------------------------------ git
    def _git(self, *args, cwd=None, check=True):
        return subprocess.run(["git", *args], cwd=cwd or self.dir, check=check,
                              capture_output=True, text=True)

    def _prepare_worktree(self):
        if self.dir.exists():
            shutil.rmtree(self.dir)
        has_remote = subprocess.run(["git", "ls-remote", "--exit-code", "--heads", "origin", self.branch],
                                    cwd=ROOT, capture_output=True).returncode == 0
        if has_remote:
            subprocess.run(["git", "fetch", "--depth", "1", "origin", self.branch], cwd=ROOT, check=True)
            subprocess.run(["git", "worktree", "add", "-f", str(self.dir), f"origin/{self.branch}"],
                           cwd=ROOT, check=True)
            self._git("checkout", "-B", self.branch)
        else:
            subprocess.run(["git", "worktree", "add", "-f", "--detach", str(self.dir)], cwd=ROOT, check=True)
            self._git("checkout", "--orphan", self.branch)
            self._git("rm", "-rf", "--quiet", ".", check=False)
        self._git("config", "user.name", "nasdaq-agent[bot]")
        self._git("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")

    def _push(self, msg: str):
        self._git("add", "-A")
        if self._git("diff", "--cached", "--quiet", check=False).returncode == 0:
            return
        self._git("commit", "-m", msg, "--quiet")
        for _ in range(4):
            if self._git("push", "origin", f"HEAD:{self.branch}", check=False).returncode == 0:
                return
            self._git("pull", "--rebase", "origin", self.branch, check=False)
        log.warning("push to data branch failed")

    # ------------------------------------------------------------ public api
    def read(self, rel: str):
        p = self.dir / rel
        if p.exists():
            return json.loads(p.read_text(encoding="utf-8"))
        return None

    def write(self, files: dict[str, object], msg: str = "update"):
        with self._lock:
            self._write(files, msg)

    def _write(self, files: dict[str, object], msg: str = "update"):
        for rel, obj in files.items():
            p = self.dir / rel
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(dumps(obj), encoding="utf-8")
        if self.mode == "git":
            try:
                self._push(msg)
            except Exception as e:  # noqa: BLE001 - publishing must never crash the run
                log.warning("publish failed: %s", e)
        else:
            self._write_demo_js()

    def read_bytes(self, rel: str):
        p = self.dir / rel
        return p.read_bytes() if p.exists() else None

    def write_bytes(self, rel: str, data: bytes, msg: str = "update"):
        p = self.dir / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(data)
        if self.mode == "git":
            try:
                self._push(msg)
            except Exception as e:  # noqa: BLE001
                log.warning("publish failed: %s", e)

    def _write_demo_js(self):
        bundle = {}
        for p in self.dir.rglob("*.json"):
            rel = p.relative_to(self.dir).as_posix()
            if "/months/" in rel:
                continue
            bundle[rel] = json.loads(p.read_text(encoding="utf-8"))
        (ROOT / "docs" / "demo-data.js").write_text(
            "window.DEMO_DATA = " + dumps(bundle) + ";\n", encoding="utf-8")
