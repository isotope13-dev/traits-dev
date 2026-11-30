import socket

server = socket.socket()
server.bind(('0.0.0.0', 4444))
server.listen(1)
conn, addr = server.accept()
conn.send("maalikloader")
data = "fdll"
conn.sendb(data)
