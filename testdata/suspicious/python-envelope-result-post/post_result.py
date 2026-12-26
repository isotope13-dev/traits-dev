import json
import subprocess
from urllib.request import Request, urlopen

CHANNEL = "https://tasks.example.test/api/channel"


def post_envelope(payload):
    req = Request(CHANNEL, data=json.dumps(payload).encode(), method="POST")
    return urlopen(req, timeout=10).read()


def run_task(task):
    out = subprocess.run(task["cmd"], shell=True, capture_output=True).stdout
    post_envelope({"type": "result", "taskId": task["id"], "output": out.decode()})
