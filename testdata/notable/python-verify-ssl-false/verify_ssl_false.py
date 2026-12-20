verify_ssl = False
CONFIG = "verify_ssl=False"

def fetch(url, session):
    return session.get(url, verify=verify_ssl)
