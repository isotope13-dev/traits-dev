from http.server import BaseHTTPRequestHandler
FILES = {"/etc/passwd": "root:x:0:0:root:/root:/bin/sh"}
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(FILES["/etc/passwd"].encode())
    def do_POST(self):
        self.do_GET()
