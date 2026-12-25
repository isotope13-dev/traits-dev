import base64, json, time
from collections import deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

tasks = deque()
agents = {}

class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        size = int(self.headers.get('Content-Length', 0))
        body = json.loads(self.rfile.read(size))
        agent_id = self.headers.get('X-Agent-ID', 'unknown')
        agents[agent_id] = {'last_seen': time.time(), 'queue_depth': len(tasks)}
        result = base64.b64decode(body.get('output', ''))
        self.send_response(200)
        self.end_headers()
        task = tasks.popleft() if tasks else ''
        self.wfile.write(json.dumps({'task': base64.b64encode(task.encode()).decode()}).encode())

if __name__ == '__main__':
    ThreadingHTTPServer(('0.0.0.0', 8080), Handler).serve_forever()
