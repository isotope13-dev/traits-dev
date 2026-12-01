import base64
import os
import socket

user = os.environ.get("USER") or "unknown"
host = socket.gethostname()
print(base64.b32encode((user + ":" + host).encode()).decode())
