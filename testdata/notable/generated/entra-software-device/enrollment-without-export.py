from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives import serialization
import requests

def enroll(bearer, label, csr):
    data = {"DeviceDisplayName": label, "CertificateRequest": csr}
    return requests.post(
        "https://enterpriseregistration.windows.net/EnrollmentServer/device/?api-version=2.0",
        headers={"Authorization": f"Bearer {bearer}"}, json=data)
