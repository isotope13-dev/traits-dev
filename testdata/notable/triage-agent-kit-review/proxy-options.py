from urllib.parse import urlparse
PROXY_SITES = ("https://mirror.example.cf", "https://mirror.example.gq")
def validate(site):
    return urlparse(site).scheme == "https"
