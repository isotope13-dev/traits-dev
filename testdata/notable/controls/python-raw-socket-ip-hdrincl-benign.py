"""Benign diagnostic: one raw socket send without kernel UAF exploit context."""
import socket

sock = socket.socket(socket.AF_INET, socket.SOCK_RAW, socket.IPPROTO_ICMP)
sock.sendto(b"\x08\x00", ("127.0.0.1", 0))