from cryptography import x509
from cryptography.hazmat.primitives import hashes

def issue(key, subject):
    renamed = x509.CertificateBuilder()
    renamed = renamed.subject_name(subject)
    signed = renamed.sign(private_key=key, algorithm=hashes.SHA256())
    return signed
