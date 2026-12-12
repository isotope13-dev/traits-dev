import re
import sys

from scapy.all import wrpcap

PATTERN = re.compile(r"\s*(.*)\s*pkt_hex\s*(\w+)\[(.*?)\]")


def read_packets(path):
    packets = []
    with open(path, "r") as handle:
        for line in handle:
            match = PATTERN.match(line)
            if not match:
                continue
            expr = f"{match.group(2)}({bytes.fromhex(match.group(3))})"
            packets.append({"context": match.group(1), "scapy": eval(expr)})
    return packets


if __name__ == "__main__":
    packets = read_packets(sys.argv[1])
    wrpcap(sys.argv[2], [pkt["scapy"] for pkt in packets])
