"""Graph dateTimeTimeZone parsing for a to-do sync helper."""
from datetime import timezone
from zoneinfo import ZoneInfo


def parse_graph_time(value):
    zone_name = str(value.get("timeZone") or "UTC")
    zone = timezone.utc
    if zone_name not in ("UTC", "Etc/UTC"):
        try:
            zone = ZoneInfo(zone_name)
        except ValueError:
            zone = timezone.utc
    return zone
