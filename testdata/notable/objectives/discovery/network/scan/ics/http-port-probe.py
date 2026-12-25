import socket

PORTS = [80, 443]


def probe(host):
    for port in PORTS:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1.0)
        sock.connect_ex((host, port))
        sock.close()
