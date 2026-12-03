from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives import serialization
import requests

def enroll(bearer, label, csr):
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    encoded = key.private_bytes(
        serialization.Encoding.PEM,
        serialization.PrivateFormat.TraditionalOpenSSL,
        serialization.NoEncryption())
    data = {"DeviceDisplayName": label, "CertificateRequest": csr}
    return requests.post(
        "https://enterpriseregistration.windows.net/EnrollmentServer/device/?api-version=2.0",
        headers={"Authorization": f"Bearer {bearer}"}, json=data)
