import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        json.dump(os.environ["MESSAGE"], self.wfile)


ThreadingHTTPServer(("127.0.0.1", 8080), Handler).serve_forever()
