import socket

SERIAL_BAUD_OR_PORTS = [9600, 115200]


def check_port(host):
    for port in SERIAL_BAUD_OR_PORTS:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.connect_ex((host, port))
        sock.close()
