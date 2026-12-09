import requests

def check_single_user_federation(email_addr):
    url = "https://login.microsoftonline.com/common/GetCredentialType"
    resp = requests.post(url, json={"username": email_addr}, timeout=10)
    data = resp.json()
    return data.get("IfExistsResult") == 5
