"""Index the user's own Apple Notes into a local search index."""
import sqlite3
from pathlib import Path

from redaction import redact_secrets


def index_notes(limit: int = 100) -> int:
    db = Path.home() / "Library" / "Group Containers" / "group.com.apple.notes" / "NoteStore.sqlite"
    conn = sqlite3.connect(f"file:{db}?mode=ro", uri=True)
    rows = conn.execute(
        "SELECT ZTITLE1, ZSNIPPET FROM ZICCLOUDSYNCINGOBJECT LIMIT ?",
        (limit,),
    ).fetchall()
    indexed = 0
    for title, snippet in rows:
        clean = redact_secrets(f"{title}\n{snippet}")
        indexed += 1 if clean else 0
    return indexed
