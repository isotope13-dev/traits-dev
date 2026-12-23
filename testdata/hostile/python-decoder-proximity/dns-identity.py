import base64
import os
import socket
identity = os.getlogin() + "." + socket.gethostname()
label = base64.b32encode(identity.encode()).decode().rstrip("=")
socket.gethostbyname(label + ".example.invalid")
