import requests

def share_device():
    headers = {"Authorization": "Bearer token"}
    return requests.post("https://api.example.invalid/v1/shared", json={"to_account": "other"}, headers=headers)
