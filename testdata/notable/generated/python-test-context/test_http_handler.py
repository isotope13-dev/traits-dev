import subprocess
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        result = subprocess.run(self.path, shell=True, capture_output=True)
        self.send_response(200)
        self.end_headers()
        self.wfile.write(result.stdout)

HTTPServer(("127.0.0.1", 8080), Handler).serve_forever()
