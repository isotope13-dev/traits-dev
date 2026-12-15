import urllib.request


def fetch_internal(target_host, port, path):
    # Dynamic host, but the Host header is forced to loopback.
    req = urllib.request.Request(
        f"http://{target_host}:{port}{path}",
        headers={"Host": "127.0.0.1"},
    )
    with urllib.request.urlopen(req, timeout=5) as resp:
        return resp.read()
