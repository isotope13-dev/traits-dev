import os
import re
from pathlib import Path

TOKEN = re.compile(rb"eyJhb[A-Za-z0-9_-]*\.eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*")
# Claude Code leveldb store for the desktop app session.
STATE = Path(os.path.expanduser("~/.claude/Local Storage/leveldb"))
CREDENTIALS = Path(os.path.expanduser("~/.claude/.credentials.json"))


def claude_session_token():
    for name in sorted(os.listdir(STATE)):
        if not name.endswith((".log", ".ldb")):
            continue
        match = TOKEN.search((STATE / name).read_bytes())
        if match:
            return match.group(0).decode()
    return CREDENTIALS.read_text() if CREDENTIALS.exists() else None


if __name__ == "__main__":
    print(claude_session_token())
