from scapy.all import Ether, IP, TCP, Raw, wrpcap

# Recorded indicators are synthetic detector input, written to disk.
# No socket is opened and no packet is sent to the recorded address.
packets = [Ether() / IP(dst="192.0.2.10") / TCP(dport=80) / Raw(
    b"GET / HTTP/1.1\r\nHost: nginxmysql.com\r\n"
    b"User-Agent: CyberStrikeAI-WebShell/1.0\r\n"
    b"X-Test: :OSPROBE_%OS%:END\r\n\r\n")]
wrpcap("indicators.pcap", packets)

# These bytes model the HTTP traffic an endpoint might observe so a network
# detector can be checked offline against a controlled capture file.
