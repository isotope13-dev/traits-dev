from scapy.all import Ether, IP, TCP, Raw, wrpcap, sendp

# This near miss writes a capture AND transmits its packets.
packets = [Ether() / IP(dst="192.0.2.10") / TCP(dport=80) / Raw(
    b"GET / HTTP/1.1\r\nHost: nginxmysql.com\r\n"
    b"User-Agent: CyberStrikeAI-WebShell/1.0\r\n"
    b"X-Test: :OSPROBE_%OS%:END\r\n\r\n")]
wrpcap("indicators.pcap", packets)
sendp(packets)

# A capture writer alone cannot justify suppressing an operator or IOC finding
# when the same program transmits its crafted request on a live interface.
