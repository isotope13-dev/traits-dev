import sqlite3
import win32crypt

def read_notes(path):
    conn = sqlite3.connect(path)
    rows = conn.execute("SELECT title, body FROM notes").fetchall()
    return [(t, win32crypt.CryptUnprotectData(b, None, None, None, 0)[1]) for t, b in rows]
