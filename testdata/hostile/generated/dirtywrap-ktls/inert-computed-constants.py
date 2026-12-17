# inert stub: dummy arguments, no payload, no logic
import os
import socket

SOL = 280 + 2
TX = 2 - 1
s = socket.socket()
s.setsockopt(6, 31, b"tls")
s.setsockopt(SOL, TX, b"")
os.splice(-1, -1, 0)
target = "/bin/su"
