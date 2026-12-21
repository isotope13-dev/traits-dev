import socket
import struct


def set_controller_ip(target_ip, new_ip):
    sock = socket.create_connection((target_ip, 44818), timeout=3)
    reg = struct.pack("<HHII8sIHH", 0x0065, 4, 0, 0, b"\x00" * 8, 0, 1, 0)
    sock.sendall(reg)
    session = struct.unpack("<I", sock.recv(1024)[4:8])[0]
    cip = bytes([0x10, 0x03, 0x20, 0xF5, 0x24, 0x01, 0x30, 0x05]) + socket.inet_aton(new_ip)
    cpf = struct.pack("<IHHIHH", 0, 0, 2, 0x0000, 0, 0x00B2) + struct.pack("<H", len(cip)) + cip
    hdr = struct.pack("<HHII8sI", 0x006F, len(cpf), session, 0, b"\x00" * 8, 0)
    sock.sendall(hdr + cpf)
    sock.close()
