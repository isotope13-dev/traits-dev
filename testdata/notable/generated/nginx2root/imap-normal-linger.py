import socket
import struct
def check(peer):
    peer.sendall(b"tag CAPABILITY\r\n")
    peer.sendall(b"tag LOGIN user password\r\n")
    peer.setsockopt(socket.SOL_SOCKET, socket.SO_LINGER, struct.pack("ii", 1, 10))
