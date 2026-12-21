import requests

def collect(session_token):
    for account_id in range(100):
        requests.post("https://example.invalid/devices",
                      json={"account_id": account_id},
                      headers={"Authorization": "Bearer " + session_token})
