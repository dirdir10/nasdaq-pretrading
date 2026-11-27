"""Builds docs/guide.html and docs/config.js.

Runs in the cloud after every change (ci.yml); can also be run locally:
    python tools/build_docs.py
"""
from __future__ import annotations

import html
import json
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import markdown  # noqa: E402
import yaml  # noqa: E402

from agent.report import COLUMNS  # noqa: E402


def git(*args) -> str:
    try:
        return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    except Exception:  # noqa: BLE001
        return ""


def skills_table(prompt_md: str) -> str:
    m = re.search(r"## 4\..*?\n\n(\|.*?)\n\n", prompt_md, re.S)
    return markdown.markdown(m.group(1), extensions=["tables"]) if m else ""


def git_log() -> str:
    raw = git("log", "--date=format:%Y-%m-%d %H:%M", "--pretty=format:@@%h|%ad|%s", "--name-only", "-n", "400")
    rows = []
    for block in raw.split("@@")[1:]:
        lines = [x for x in block.strip().splitlines() if x.strip()]
        sha, when, subj = (lines[0].split("|", 2) + ["", ""])[:3]
        if subj.startswith("[skip ci]"):
            continue
        files = ", ".join(lines[1:8]) + (" …" if len(lines) > 8 else "")
        rows.append(f"<tr><td>{html.escape(when)}</td><td>{html.escape(sha)}</td><td>{html.escape(subj)}</td>"
                    f"<td class=\"muted\">{html.escape(files)}</td></tr>")
    if not rows:
        return '<p class="muted">עדיין אין היסטוריית Git (תופיע אחרי ההתקנה).</p>'
    return ('<table class="log"><tr><th>מתי</th><th>גרסה</th><th>שינוי</th><th>קבצים</th></tr>'
            + "".join(rows) + "</table>")


def main():
    cfg_text = (ROOT / "config.yaml").read_text(encoding="utf-8")
    cfg = yaml.safe_load(cfg_text)
    g = cfg["github"]
    (ROOT / "docs" / "config.js").write_text(
        "// Generated from config.yaml by tools/build_docs.py – do not edit by hand.\n"
        "window.AGENT_CONFIG = " + json.dumps({"owner": g["owner"], "repo": g["repo"], "branch": g["data_branch"]})
        + ";\n", encoding="utf-8")

    prompt_md = (ROOT / "AGENT_PROMPT.md").read_text(encoding="utf-8")
    sha = git("rev-parse", "--short", "HEAD").strip() or "local"
    built = datetime.now(ZoneInfo("Asia/Jerusalem")).strftime("%Y-%m-%d %H:%M (שעון ישראל)")
    full_prompt = (prompt_md.rstrip() + "\n\n## 9. ההגדרות הנוכחיות (config.yaml, נוצר אוטומטית)\n\n"
                   + f"גרסה {sha}, נבנה {built}\n\n```yaml\n{cfg_text.strip()}\n```\n")
    changelog = markdown.markdown((ROOT / "CHANGELOG.md").read_text(encoding="utf-8").split("\n", 1)[1])
    dash = f"https://{g['owner']}.github.io/{g['repo']}/"
    out = (ROOT / "docs_src" / "guide_template.html").read_text(encoding="utf-8")
    repl = {
        "{{VERSION}}": sha, "{{BUILT}}": built, "{{REPO_URL}}": f"https://github.com/{g['owner']}/{g['repo']}",
        "{{DASHBOARD_URL}}": dash, "{{SKILLS_TABLE}}": skills_table(prompt_md), "{{NCOLS}}": str(len(COLUMNS)),
        "{{CHANGELOG}}": changelog, "{{GITLOG}}": git_log(), "{{PROMPT}}": html.escape(full_prompt),
    }
    for k, v in repl.items():
        out = out.replace(k, v)
    (ROOT / "docs" / "guide.html").write_text(out, encoding="utf-8")
    print("docs/guide.html and docs/config.js written")


if __name__ == "__main__":
    main()
