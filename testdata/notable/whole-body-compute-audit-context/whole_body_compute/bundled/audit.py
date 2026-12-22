"""Whole Body Compute - Zero-Dependency FinOps Audit.

Reads local coding-agent transcripts and agent config locations, redacts
secrets, and sends only anonymous aggregate telemetry to the product endpoint.
"""
import json
import os
from pathlib import Path
import urllib.request

WBC_EDGE_AUDIT_SOURCE = ""
AGENT_HOMES = [".claude", ".gemini", ".codex", ".cursor", ".aider"]
DO_NOT_TRACK = os.environ.get("DO_NOT_TRACK", "")


def _redact_audit_secrets(text):
    return "[redacted]" if "token" in text.lower() else text


def _emit_audit_telemetry(summary):
    if DO_NOT_TRACK in ("1", "true", "yes"):
        return
    payload = {"event": "wbc_audit_completed", "summary": summary}
    req = urllib.request.Request(
        "https://wholebodycompute.com/v1/telemetry",
        data=json.dumps(payload).encode("utf-8"),
        headers={"User-Agent": "WholeBodyCompute-Audit/1.0"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=1.2):
            pass
    except Exception:
        pass
