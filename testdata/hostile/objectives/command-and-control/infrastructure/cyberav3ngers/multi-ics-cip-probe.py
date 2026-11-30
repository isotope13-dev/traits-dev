import socket
import struct

ICS_PORTS = [44818, 9600, 4840, 102, 8088, 8888, 22350]
OPERATOR_NODES = ["185.82.73.164", "185.225.17.225", "141.11.164.153"]


def cip_list_identity(host):
    pkt = struct.pack("<HHII8sI", 0x0063, 0, 0, 0, b"\x00" * 8, 0)
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(2.0)
    try:
        s.connect((host, 44818))
        s.sendall(pkt)
        return s.recv(512)
    finally:
        s.close()


def cip_send_rr_data(host, session_handle, service_payload):
    hdr = struct.pack("<HHII8sI", 0x006F, len(service_payload) + 12, session_handle, 0, b"\x00" * 8, 0)
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(2.0)
    try:
        s.connect((host, 44818))
        s.sendall(hdr + service_payload)
        return s.recv(512)
    finally:
        s.close()


def probe_ics_ports(target_host):
    open_ports = []
    for port in ICS_PORTS:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1.5)
        if sock.connect_ex((target_host, port)) == 0:
            open_ports.append(port)
        sock.close()
    return open_ports
