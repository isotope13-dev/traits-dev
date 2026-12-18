import requests


def report(webhook):
    requests.post(webhook, json={"hostname": "workstation", "status": "ok"})
