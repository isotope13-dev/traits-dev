"""Resolve a hostname through Google's public DNS-over-HTTPS JSON API."""

import json
import urllib.parse
import urllib.request

RESOLVER = "https://dns.google/resolve?name=%s&type=%d"


def resolve(name, rtype=1):
    url = RESOLVER % (urllib.parse.quote(name), rtype)
    with urllib.request.urlopen(url, timeout=5) as response:
        return json.load(response)


if __name__ == "__main__":
    import sys

    for answer in resolve(sys.argv[1]).get("Answer", []):
        print(answer["name"], answer["data"])
