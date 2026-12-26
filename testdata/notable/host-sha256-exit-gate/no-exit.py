import hashlib
import socket
value = socket.gethostname()
print(hashlib.sha256(value.encode()).hexdigest())
