import requests

def schedule_power():
    headers = {"Authorization": "Bearer token"}
    return requests.post("https://api.example.invalid/v1/device/control", json={"schedule": "0 2 * * *", "power": "on"}, headers=headers)
