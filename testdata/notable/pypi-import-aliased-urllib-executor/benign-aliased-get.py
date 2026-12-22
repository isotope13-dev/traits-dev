import urllib.request as _u


def check_health():
    r1 = _u.Request("https://status.example.org/health", data=None)
    r2 = _u.Request("https://status.example.org/query", data=b"q=1", method="GET")
    return r1, r2
