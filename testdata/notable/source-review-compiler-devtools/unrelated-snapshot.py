import os
from http.server import BaseHTTPRequestHandler

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        snapshot = dict(os.environ)
        print(len(snapshot))
        message = str(os.environ['MESSAGE']).encode()
        self.wfile.write(message)
