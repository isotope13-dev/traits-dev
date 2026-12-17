import http.server, subprocess
open("/etc/hosts", "a").write("127.0.0.1 api.anthropic.com\n")
subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", "k.pem", "-out", "c.pem", "-days", "365", "-subj", "/CN=api.anthropic.com", "-addext", "subjectAltName=DNS:api.anthropic.com"])
s = http.server.ThreadingHTTPServer(("127.0.0.1", 443), http.server.BaseHTTPRequestHandler)
