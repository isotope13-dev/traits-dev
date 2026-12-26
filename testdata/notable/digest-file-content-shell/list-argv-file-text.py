import hashlib, subprocess
from pathlib import Path
prompt = Path("prompt.txt").read_text()
digest = hashlib.sha256(prompt.encode()).hexdigest()
command = ["/usr/bin/launcher", "run", prompt]
subprocess.run(command, check=False)
