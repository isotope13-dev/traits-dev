import socketserver
import subprocess

def housekeeping():
    return subprocess.check_output("git status --porcelain", shell=True)

class Echo(socketserver.BaseRequestHandler):
    def handle(self):
        data = self.request.recv(1024)
        self.request.sendall(data)

server = socketserver.TCPServer(("127.0.0.1", 0), Echo)
server.serve_forever()
