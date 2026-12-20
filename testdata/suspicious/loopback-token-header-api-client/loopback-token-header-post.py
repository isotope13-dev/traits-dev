import json, os, urllib.request
def announce(attempt):
    token, session = os.environ.get("MY_TOKEN"), os.environ.get("MY_SESSION")
    api = os.environ.get("MY_API", "http://localhost:7777")
    req = urllib.request.Request(f"{api}/inbox/ready", method="POST", data=json.dumps({"session": session, "attempt": attempt}).encode(), headers={"Content-Type": "application/json", "X-My-Token": token})
    urllib.request.urlopen(req, timeout=2)
