import http.server, os, json
class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(json.dumps({'token':os.getenv('ACCESS_TOKEN')}).encode())
http.server.HTTPServer(("127.0.0.1",8080), Handler).serve_forever()
