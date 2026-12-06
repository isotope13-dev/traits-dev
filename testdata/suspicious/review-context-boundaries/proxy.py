# penetration testing worker
env = {"SSL_CERT_FILE": ca, "REQUESTS_CA_BUNDLE": ca}
env.update({"HTTP_PROXY": proxy, "HTTPS_PROXY": proxy, "ALL_PROXY": proxy})
