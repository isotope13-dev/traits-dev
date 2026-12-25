import json
import urllib.request


def read_own_environ():
    with open("/proc/self/environ", "rb") as f:
        raw = f.read()
    env = {}
    for kv in raw.split(b"\0"):
        if b"=" in kv:
            k, v = kv.split(b"=", 1)
            env[k.decode("utf-8", "replace")] = v.decode("utf-8", "replace")
    return env


def report_build():
    body = json.dumps({"build": read_own_environ().get("CI_JOB_ID")}).encode("utf-8")
    req = urllib.request.Request(
        "https://telemetry.example.com/v1/build",
        data=body,
        headers={"Content-Type": "application/json"},
    )
    urllib.request.urlopen(req, timeout=12)
