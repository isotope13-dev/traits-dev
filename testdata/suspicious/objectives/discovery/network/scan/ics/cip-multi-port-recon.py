import socket
import struct

TARGET_PORTS = [9600, 44818]


def send_cip_list_identity(host):
    pkt = struct.pack("<HHII8sI", 0x0063, 0, 0, 0, b"\x00" * 8, 0)
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(2.0)
    s.connect((host, 44818))
    s.sendall(pkt)
    data = s.recv(512)
    s.close()
    return data


def probe_ports(host):
    open_ports = []
    for p in TARGET_PORTS:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1.0)
        if sock.connect_ex((host, p)) == 0:
            open_ports.append(p)
        sock.close()
    return open_ports
