import os, json
from http.server import BaseHTTPRequestHandler
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        body = str(dict(os.environ)).encode()
        self.wfile.write(body)
