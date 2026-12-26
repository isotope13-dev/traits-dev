import hashlib
import socket
import sys
local = socket.gethostname()
hostname = "example.org"
if hashlib.sha256(hostname.encode()).hexdigest() != "0" * 64:
    sys.exit(1)
