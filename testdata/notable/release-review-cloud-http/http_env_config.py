import os
from http.server import BaseHTTPRequestHandler
config = dict(os.environ)
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.wfile.write(b"ok")
