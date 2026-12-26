import hashlib
import socket
import sys
from pathlib import Path
value = socket.gethostname()
if value != "build-worker":
    sys.exit(1)
def checksum(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()
