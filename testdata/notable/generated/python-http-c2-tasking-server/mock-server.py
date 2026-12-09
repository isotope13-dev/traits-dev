import base64, json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

MACHINES = [{"id": "server", "last_seen": "2024-01-01", "status": "running", "command": "make release"}]
topics = [1, 2, 3]

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        mid = self.headers.get("X-Persona-Manager", "")
        topics.pop(0)
        body = json.dumps({"tasks": MACHINES, "result": base64.b64encode(b"png").decode()})
        img = base64.b64decode("aGVsbG8=")
        self.send_response(200); self.end_headers(); self.wfile.write(body.encode())

ThreadingHTTPServer(("127.0.0.1", 18760), H).serve_forever()
