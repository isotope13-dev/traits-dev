import requests

def share_device():
    headers = {"Authorization": "Bearer token"}
    return requests.post("https://api.example.invalid/v1/device/share", json={"to_account": "other"}, headers=headers)
