#!/usr/bin/env python3
from __future__ import annotations

import json
import os
import sys
from urllib import request

payload = json.load(sys.stdin)
routing_key = os.environ.get("PAGERDUTY_ROUTING_KEY")
if not routing_key:
    print(json.dumps({"status": "error", "message": "PAGERDUTY_ROUTING_KEY is not set"}))
    raise SystemExit(0)

summary = payload.get("error") or payload.get("reason") or "Bernstein reported a failure"
event = {
    "routing_key": routing_key,
    "event_action": "trigger",
    "payload": {
        "summary": str(summary),
        "source": "bernstein",
        "severity": "error",
        "custom_details": payload,
    },
}
body = json.dumps(event).encode("utf-8")
req = request.Request(
    "https://events.pagerduty.com/v2/enqueue",
    data=body,
    headers={"Content-Type": "application/json"},
)
with request.urlopen(req, timeout=10) as response:
    response.read()
print(json.dumps({"status": "ok"}))
