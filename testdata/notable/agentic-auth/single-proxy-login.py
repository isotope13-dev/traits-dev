import requests


def login(login_url, username, password, proxy_url):
    session = requests.Session()
    session.proxies.update({"http": proxy_url, "https": proxy_url})
    session.headers.update({"User-Agent": "artex-auth-pentest"})
    return session.post(login_url, data={"username": username, "password": password})
