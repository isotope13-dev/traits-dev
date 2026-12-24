# ICMP echo probe over a raw socket with the IP header included.
import socket
import struct


def probe(host, icmp_packet):
    s = socket.socket(socket.AF_INET, socket.SOCK_RAW, socket.IPPROTO_ICMP)
    s.setsockopt(socket.IPPROTO_IP, socket.IP_HDRINCL, 1)
    s.sendto(icmp_packet, (host, 0))
    s.close()
    return struct.calcsize('!BBH')
