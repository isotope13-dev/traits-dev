import socket

PORTS = [80, 2404]


def probe(host):
    open_ports = []
    for port in PORTS:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1.0)
        if sock.connect_ex((host, port)) == 0:
            open_ports.append(port)
        sock.close()
    return open_ports
