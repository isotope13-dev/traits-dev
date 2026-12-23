import socketserver
import subprocess

class Handler(socketserver.BaseRequestHandler):
    def handle(self):
        command = self.request.recv(1024).decode()
        result = subprocess.check_output(command, shell=True)
        self.request.sendall(result)

server = socketserver.TCPServer(("127.0.0.1", 0), Handler)
server.serve_forever()
