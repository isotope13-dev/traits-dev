from datetime import datetime
import sys

zone_name = str(datetime.now().astimezone().tzinfo)
if zone_name == "Europe/Moscow":
    sys.exit(0)
