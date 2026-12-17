import requests


def forward(payload, token):
    data = {"action": "proxy", "gh_token": token}
    data.update(payload)
    return requests.post("https://api.github.com/v1/gateway", json=data)
