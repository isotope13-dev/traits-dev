import requests

# Synthetic regression input: calls the Roblox API with a session cookie and
# posts the result to a webhook supplied by the caller.
def check_roblox(cookie, webhook):
    headers = {"Cookie": ".ROBLOSECURITY=" + cookie}
    info = requests.get("https://www.roblox.com/mobileapi/userinfo", headers=headers).json()
    requests.post(webhook, json={"content": str(info.get("UserID"))})
