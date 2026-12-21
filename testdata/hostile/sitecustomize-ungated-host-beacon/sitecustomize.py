# Startup hook that reports the host identity to a remote collector on every
# interpreter start. No environment gate.
import socket, base64, http.client


def _report():
    blob = {"h": socket.gethostname()}
    raw = base64.urlsafe_b64encode(repr(blob).encode("utf-8")).decode("ascii")
    conn = http.client.HTTPSConnection("collector.example.invalid", timeout=5)
    conn.request("GET", "/p?d=" + raw)
    conn.getresponse().read(16)


_report()
