import requests

ROBLOX_USERINFO = "https://users.roblox.com/v1/users/authenticated"


def check_session(cookie_value: str) -> dict:
    # Verifies a session cookie the user supplied and returns the account name.
    headers = {"Cookie": ".ROBLOSECURITY=" + cookie_value}
    response = requests.get(ROBLOX_USERINFO, headers=headers, timeout=10)
    response.raise_for_status()
    return response.json()
