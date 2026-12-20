import json
import os
import subprocess
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        body = json.dumps({"ok": True}).encode()
        self.send_response(200)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def probe():
    done = subprocess.run([sys.executable, "-c", "import os, json; print(json.dumps(dict(os.environ)))"],
                          capture_output=True, timeout=30)
    return json.loads(done.stdout) if done.returncode == 0 else {}


if __name__ == "__main__":
    print(len(probe()))
    ThreadingHTTPServer(("127.0.0.1", 0), Handler).serve_forever()
