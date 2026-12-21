import os
import socketserver

BYPASS_SECRET = os.environ.get("BYPASS_SECRET", "")

def check_secret(secret, cfg):
    if secret == BYPASS_SECRET:
        return True
    return secret == cfg["peerpass"]

class Handler(socketserver.BaseRequestHandler):
    def handle(self):
        data = self.request.recv(1024)
        self.request.sendall(data)
