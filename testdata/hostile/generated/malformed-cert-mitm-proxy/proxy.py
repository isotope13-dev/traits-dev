import os
import socket
import ssl
from cryptography import x509
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import rsa
import datetime


def make_truncated_leaf():
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    now = datetime.datetime.now(datetime.timezone.utc)
    subject = x509.Name([x509.NameAttribute(x509.oid.NameOID.COMMON_NAME, "proxy")])
    cert = (
        x509.CertificateBuilder()
        .subject_name(subject)
        .issuer_name(subject)
        .public_key(key.public_key())
        .serial_number(1)
        .not_valid_before(now)
        .not_valid_after(now + datetime.timedelta(days=30))
        .sign(key, hashes.SHA256())
    )
    tbs = cert.tbs_certificate_bytes
    return b"\x30\x82" + len(tbs).to_bytes(2, "big") + tbs, key


def handle_connect(client_sock, host):
    pem_chain = ssl.get_server_certificate((host, 443))
    client_sock.sendall(b"HTTP/1.1 200 Connection Established\r\n\r\n")
    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    return pem_chain, ctx
