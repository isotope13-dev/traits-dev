import os
import requests

resp = requests.get(
    "https://api.github.com/user",
    headers={"Authorization": f"Bearer {os.environ.get('GH_TOKEN', 'proxy-managed')}"},
    timeout=10,
)
print(resp.status_code)
