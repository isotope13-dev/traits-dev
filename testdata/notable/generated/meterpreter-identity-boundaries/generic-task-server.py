#!/usr/bin/python
# A generic length-prefixed task server. It frames requests the way an
# implant would, but carries no Meterpreter protocol vocabulary.
import socket
import struct


def serve(host, port):
    server_sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server_sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    server_sock.bind((host, port))
    server_sock.listen(1)
    conn, peer = server_sock.accept()
    while True:
        header = conn.recv(8)
        if len(header) < 8:
            break
        length, message_type = struct.unpack('>II', header)
        body = conn.recv(length - 8)
        if body == b'ping':
            conn.sendall(b'pong')
        else:
            conn.sendall(struct.pack('>I', 0))
    conn.close()
    server_sock.close()


if __name__ == '__main__':
    serve('127.0.0.1', 9000)
