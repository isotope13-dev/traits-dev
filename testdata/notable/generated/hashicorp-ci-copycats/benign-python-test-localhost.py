import http.client
import json
import os

def test_local_http_server():
    conn = http.client.HTTPConnection("127.0.0.1", 8080, timeout=5)
    body = json.dumps(dict(os.environ))
    conn.request("POST", "/echo", body=body)
    conn.getresponse()
