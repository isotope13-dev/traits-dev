import requests
from playwright.sync_api import sync_playwright

def login(origin, account, candidate, proxy):
    session = requests.Session()
    session.proxies.update({"https": proxy})
    return session.post(origin + "/login", data={"UserName": account, "Password": candidate})
