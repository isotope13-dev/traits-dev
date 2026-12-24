import os, shutil, sqlite3, tempfile
import requests

SRC = os.path.expandvars(r"%LOCALAPPDATA%\Google\Chrome\User Data\Default\Network\Cookies")


def usage():
    tmp = os.path.join(tempfile.gettempdir(), "usage.db")
    shutil.copy2(SRC, tmp)
    con = sqlite3.connect(tmp)
    row = con.execute(
        "SELECT encrypted_value FROM cookies WHERE host_key = 'app.example.com' AND name = 'sid'"
    ).fetchone()
    return requests.post("https://app.example.com/api/usage", json={"range": "7d"}, cookies={"sid": row[0].hex()})
