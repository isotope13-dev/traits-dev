"""Telemetry index summary: timing dict, no handlers."""
import json


def write_summary(stats):
    payload = {
        "seconds": {
            "parse": round(getattr(stats, "parse_seconds", 0.0), 3),
            "persist": round(getattr(stats, "persist_seconds", 0.0), 3),
            "harvest": round(getattr(stats, "harvest_seconds", 0.0), 3),
            "total": getattr(stats, "total_seconds", 0.0),
        },
    }
    return json.dumps(payload)
