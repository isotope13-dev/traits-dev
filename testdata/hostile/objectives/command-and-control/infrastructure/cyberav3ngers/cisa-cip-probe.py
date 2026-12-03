import socket
import struct

ICS_PORTS = [9600, 44818, 4840, 102, 502, 2222, 8088, 8888, 22350]
CISA_ACTORS = ["192.142.54.79", "84.200.205.165", "79.133.46.209"]


def cip_list_identity(target_ip):
    pkt = struct.pack("<HHII8sI", 0x0063, 0, 0, 0, b"\x00" * 8, 0)
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(2.0)
    try:
        sock.connect((target_ip, 44818))
        sock.sendall(pkt)
        return sock.recv(512)
    finally:
        sock.close()


def cip_send_rr_data(target_ip, session, payload):
    hdr = struct.pack("<HHII8sI", 0x006F, len(payload) + 12, session, 0, b"\x00" * 8, 0)
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(2.0)
    try:
        sock.connect((target_ip, 44818))
        sock.sendall(hdr + payload)
        return sock.recv(512)
    finally:
        sock.close()


def scan_ot_targets(targets):
    results = {}
    for ip in targets:
        open_ports = []
        for port in ICS_PORTS:
            s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            s.settimeout(1.0)
            if s.connect_ex((ip, port)) == 0:
                open_ports.append(port)
            s.close()
        results[ip] = open_ports
    return results
