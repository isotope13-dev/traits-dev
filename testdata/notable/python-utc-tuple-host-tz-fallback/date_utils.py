"""Graph dateTimeTimeZone parsing for a to-do sync helper."""
import os
from datetime import datetime, timezone

try:
    from zoneinfo import ZoneInfo
except ImportError:
    ZoneInfo = None


def local_zone():
    name = os.environ.get("TZ", "").lstrip(":")
    if name and ZoneInfo is not None:
        try:
            return ZoneInfo(name)
        except ValueError:
            pass
    return datetime.now().astimezone().tzinfo


def parse_graph_time(value):
    zone_name = str(value.get("timeZone") or "UTC")
    zone = timezone.utc
    if zone_name not in ("UTC", "Etc/UTC") and ZoneInfo is not None:
        try:
            zone = ZoneInfo(zone_name)
        except ValueError:
            zone = timezone.utc
    return zone
