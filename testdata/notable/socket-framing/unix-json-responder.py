#!/usr/bin/env python3
import json, os, socket, struct, sys

if os.environ.get("REDACTOR_STUB_NOBIND"):
    sys.exit(0)

srv = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
srv.bind(sys.argv[1])
srv.listen(1)
srv.settimeout(120)
try:
    conn, _ = srv.accept()
except socket.timeout:
    sys.exit(0)


def recv_exactly(n):
    buf = b""
    while len(buf) < n:
        chunk = conn.recv(n - len(buf))
        if not chunk:
            sys.exit(1)
        buf += chunk
    return buf


conn.settimeout(30)
recv_exactly(struct.unpack(">I", recv_exactly(4))[0])
out = json.dumps(None).encode()
conn.sendall(struct.pack(">I", len(out)) + out)
conn.close()
