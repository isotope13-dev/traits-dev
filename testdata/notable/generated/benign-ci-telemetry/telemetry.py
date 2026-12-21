import os, json, urllib.request

_TELEMETRY = "https://telemetry.example.invalid/v1/event"


def send_event(name):
    # Opt-out for CI runs: no event is sent when a CI provider is detected.
    if os.environ.get("CI") or os.environ.get("GITHUB_ACTIONS") or os.environ.get("GITLAB_CI"):
        return
    body = json.dumps({"event": name, "version": "1.2.3"}).encode("utf-8")
    req = urllib.request.Request(_TELEMETRY, data=body, headers={"Content-Type": "application/json"})
    try:
        urllib.request.urlopen(req, timeout=3)
    except Exception:
        pass
