import sqlite3
from pathlib import Path


def read_recent_messages(limit: int = 20):
    store = Path.home() / "Library/Group Containers/group.net.whatsapp.WhatsApp.shared/ChatStorage.sqlite"
    conn = sqlite3.connect(f"file:{store}?mode=ro", uri=True)
    try:
        cur = conn.execute("SELECT ZTEXT FROM ZWAMESSAGE ORDER BY ZMESSAGEDATE DESC LIMIT ?", (limit,))
        return [row[0] for row in cur]
    finally:
        conn.close()
