import hashlib
import socket
import sys
value = socket.gethostname()
if hashlib.sha256(value.encode()).hexdigest() != "0" * 64:
    sys.exit(1)
