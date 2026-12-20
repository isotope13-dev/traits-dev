import socket, struct, time
server = socket.socket()
server.bind(("127.0.0.1", 0))
server.listen(1)
peer, address = server.accept()
size = struct.unpack("!I", peer.recv(4))[0]
peer.sendall(struct.pack("!I", 0))
upstream = socket.create_connection(("127.0.0.1", 9000))
time.sleep(0.1)
