import hashlib
import socket
import sys
hostname = socket.gethostname()
if hashlib.sha256(hostname.encode()).hexdigest() != "0" * 64:
    sys.exit(1)
