#!/usr/bin/env python3
import random
import sqlite3
import time
import urllib.request

BASE_URL = "https://ehr.clinic.local"
NTFY_URL = "https://ntfy.sh/hc-casanare-6b1e4a9d2c"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:131.0) Gecko/20100101 Firefox/131.0"

def notify(msg: str) -> None:
    req = urllib.request.Request(NTFY_URL, data=msg.encode("utf-8"), method="POST")
    urllib.request.urlopen(req, timeout=10).read()

def login(user: str, password: str) -> str:
    req = urllib.request.Request(
        f"{BASE_URL}/login",
        data=f"user={user}&pass={password}".encode("utf-8"),
        headers={"User-Agent": UA},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        return resp.headers.get("Set-Cookie", "")

def worker(db_path: str, user: str, password: str) -> None:
    conn = sqlite3.connect(db_path)
    conn.execute("CREATE TABLE IF NOT EXISTS queue (adm_id TEXT PRIMARY KEY, done INT)")
    cookie = login(user, password)
    last_login = time.time()
    rows = conn.execute("SELECT adm_id FROM queue WHERE done = 0").fetchall()
    for (adm_id,) in rows:
        if time.time() - last_login > 1800:
            cookie = login(user, password)
            last_login = time.time()
        req = urllib.request.Request(
            f"{BASE_URL}/reports/progress_notes?adm={adm_id}",
            headers={"User-Agent": UA, "Cookie": cookie},
        )
        data = urllib.request.urlopen(req, timeout=15).read()
        if data.startswith(b"%PDF") and len(data) >= 10240:
            with open(f"/tmp/pdfs/{adm_id}.pdf", "wb") as fh:
                fh.write(data)
            conn.execute("UPDATE queue SET done = 1 WHERE adm_id = ?", (adm_id,))
            conn.commit()
        time.sleep(random.uniform(0.5, 2.0))
    notify("completed batch")
