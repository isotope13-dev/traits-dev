from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives import serialization
import requests

def provision(display_name, token, api_version):
    software_key = ec.generate_private_key(ec.SECP256R1())
    private_blob = software_key.private_bytes(
        serialization.Encoding.PEM,
        serialization.PrivateFormat.TraditionalOpenSSL,
        serialization.NoEncryption())
    payload = {"DeviceDisplayName": display_name, "DeviceType": "MacOS"}
    return requests.post(
        f"https://enterpriseregistration.windows.net/EnrollmentServer/device/?api-version={api_version}",
        json=payload, headers={"Authorization": f"Bearer {token}"})
