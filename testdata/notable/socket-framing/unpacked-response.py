import socket, struct
server = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
server.bind("/tmp/example-service.sock")
server.listen(1)
peer, _ = server.accept()
size = struct.unpack("<I", peer.recv(4))[0]
peer.sendall(b"ok")
