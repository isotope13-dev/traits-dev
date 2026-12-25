import sys

import requests

base = sys.argv[1] if len(sys.argv) > 1 else "https://panel.example.invalid"
resp = requests.get(base + "/SetupWizard.aspx/", timeout=10)
print(resp.status_code, len(resp.content))
