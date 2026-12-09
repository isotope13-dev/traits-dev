import requests

def check_accounts(accounts):
    endpoint = "https://login.microsoftonline.com/common/GetCredentialType"
    found = []
    for account in accounts:
        r = requests.post(endpoint, json={"username": account})
        body = r.json()
        if body.get("IfExistsResult") in (0, 5, 6):
            found.append(account)
    return found
