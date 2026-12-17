#!/bin/sh
# inert stub: dummy arguments, no payload, no logic
python3 - <<'PY'
import os
import socket
s = socket.socket()
s.setsockopt(6, 31, b"tls")
s.setsockopt(282, 1, b"")
os.splice(-1, -1, 0)
target = "/bin/su"
PY
