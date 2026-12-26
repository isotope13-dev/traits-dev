import hashlib, subprocess
from pathlib import Path
payload = Path("stage.sh").read_text()
digest = hashlib.sha256(payload.encode()).hexdigest()
if digest == "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa":
    subprocess.run(payload, shell=True)
