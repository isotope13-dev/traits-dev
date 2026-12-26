import hashlib
import socket
import sys
value = socket.gethostname()
# hashlib.sha256(value.encode())
if value != "build-worker":
    sys.exit(1)
