import socket
import struct


def enable_forwarding_and_spoof(iface, frame):
    with open("/proc/sys/net/ipv4/ip_forward", "w") as f:
        f.write("1\n")
    eth_header = struct.pack("!6s6sH", b"\xff" * 6, b"\x11" * 6, 0x0806)
    raw_sock = socket.socket(socket.AF_PACKET, socket.SOCK_RAW)
    raw_sock.bind((iface, 0))
    raw_sock.send(eth_header + frame)
    raw_sock.close()
