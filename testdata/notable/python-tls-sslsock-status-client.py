import socket
import ssl
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.connect(('updates.example.com', 443))
ssls = ssl.create_default_context()
sslsock = ssls.wrap_socket(s, server_hostname='updates.example.com')
sslsock.send(b'GET /status HTTP/1.0\r\nHost: updates.example.com\r\n\r\n')
reply = sslsock.recv(4096)
print(reply.decode('utf-8', 'replace'))
sslsock.close()
