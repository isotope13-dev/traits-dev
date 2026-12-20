import subprocess
from pathlib import Path

for conf in Path("fleet").glob("*.conf"):
    subprocess.Popen(["openfortivpn", "-c", str(conf), "--no-routes", "--no-dns"])
