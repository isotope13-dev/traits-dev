#!/usr/bin/env python3
import base64
from http.server import BaseHTTPRequestHandler, HTTPServer
import urllib.parse

jobs = []


class WorkerHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/next":
            item = jobs.pop(0) if jobs else ""
            self.send_response(200)
            self.end_headers()
            self.wfile.write(item.encode("utf-8"))
        elif parsed.path == "/ack":
            qs = urllib.parse.parse_qs(parsed.query)
            payload = base64.b64decode(qs.get("payload", [""])[0])
            with open("worker.log", "ab") as fh:
                fh.write(payload)
            self.send_response(200)
            self.end_headers()


if __name__ == "__main__":
    HTTPServer(("127.0.0.1", 8080), WorkerHandler).serve_forever()
