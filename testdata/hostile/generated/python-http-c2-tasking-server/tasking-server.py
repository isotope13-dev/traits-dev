import base64, json
from collections import deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

agents = {}
tasks = deque()

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        aid = self.headers.get("X-Agent-Id", "")
        agents[aid]["last_seen"] = time.time()
        cmd = tasks.popleft()
        body = json.dumps({"command": base64.b64encode(cmd).decode(), "result": "ok"})
        self.send_response(200); self.end_headers(); self.wfile.write(body.encode())
    def do_POST(self):
        out = base64.b64decode(self.rfile.read(100))
        agents["x"]["last_seen"] = 1

ThreadingHTTPServer(("127.0.0.1", 9000), H).serve_forever()
