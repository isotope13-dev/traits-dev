import urllib.request


def fetch_status():
    req = urllib.request.Request("https://status.example.org/health")
    with urllib.request.urlopen(req, timeout=3) as resp:
        return resp.read()
