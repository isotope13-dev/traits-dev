import requests

DOMAIN_LIST = "https://raw.githubusercontent.com/letters9813/pythonclient-test/main/domain.txt"

def fetch_body(host):
    return requests.get("http://" + host + "/codepy", timeout=10).text
