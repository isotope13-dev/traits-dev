import requests


def generate_tv_link(api_url, account_id):
    resp = requests.post(api_url, json={"account": account_id}, timeout=10)
    token = resp.json()["token"]
    return f"https://www.netflix.com/tv2?nftoken={token}"
