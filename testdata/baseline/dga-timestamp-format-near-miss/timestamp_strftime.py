from datetime import datetime

def isoformat(ts: datetime) -> str:
    return ts.strftime("%Y-%m-%dT%H:%M:%SZ")
