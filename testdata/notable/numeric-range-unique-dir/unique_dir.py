import os
from datetime import datetime, timezone

base_name = "ag-" + datetime.now(timezone.utc).strftime("%Y%m%d_%H%M%S")
for i in range(1000):
    path = os.path.join("/tmp", base_name if i == 0 else f"{base_name}-{i:03d}")
    try:
        os.makedirs(path, exist_ok=False)
        break
    except FileExistsError:
        continue
