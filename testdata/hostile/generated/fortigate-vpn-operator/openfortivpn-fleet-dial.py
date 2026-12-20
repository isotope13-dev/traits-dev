import json
import subprocess
from pathlib import Path

for conf in Path("fleet").glob("*.conf"):
    proc = subprocess.run(["openfortivpn", "-c", str(conf)], capture_output=True, text=True)
    with open(f"fleet/out/{conf.stem}.json", "w") as f:
        json.dump({"code": proc.returncode}, f)