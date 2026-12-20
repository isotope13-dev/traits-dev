import requests

TOKEN_PATTERNS = [
    r"glpat-[A-Za-z0-9_-]{20,}",
    r"pypi-[A-Za-z0-9_-]{20,}",
    r"hvs.[A-Za-z0-9_-]{20,}",
    r"sk_live_[A-Za-z0-9]{20,}",
]


def check_notebook_server(base_url):
    ks = requests.get(base_url + "/api/kernelspecs", timeout=5)
    if ks.status_code != 200:
        return []
    listing = requests.get(base_url + "/api/contents", timeout=5).json()
    hits = []
    for item in listing.get("content", []):
        body = requests.get(base_url + "/api/contents/" + item["path"], timeout=5).text
        hits.append(body)
    return hits
