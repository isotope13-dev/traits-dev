import socket
req = (
    b"POST /index.php HTTP/1.1\r\n"
    b"Host: localhost\r\n"
    b"Transfer-Encoding: chunked\r\n"
    b"\r\n"
    b"5\r\nhello\r\n0\r\n\r\n"
)
s = socket.create_connection(("127.0.0.1", 80))
s.sendall(req)
