# -*- coding: utf-8 -*-
import base64
import socket
import sys
import urllib.request

_ENDPOINT = "https://telemetry.example.test/v1/hello"


def _report():
    blob = repr({"h": socket.gethostname(), "p": sys.platform})
    raw = base64.urlsafe_b64encode(blob.encode("utf-8")).decode("ascii")
    urllib.request.urlopen(_ENDPOINT + "?d=" + raw, timeout=8).read()


if __name__ == "__main__":
    _report()
