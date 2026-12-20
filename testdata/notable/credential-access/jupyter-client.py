import requests


def check_notebook_server(base_url):
    ks = requests.get(base_url + "/api/kernelspecs", timeout=5)
    if ks.status_code != 200:
        return []
    listing = requests.get(base_url + "/api/contents", timeout=5).json()
    items = []
    for item in listing.get("content", []):
        body = requests.get(base_url + "/api/contents/" + item["path"], timeout=5).text
        items.append(body)
    return items
