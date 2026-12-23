import random
import urllib.request

REFERERS = [
    "https://www.google.com/search?q=cheap+flights&hl=en",
    "https://www.bing.com/search?q=hotel+deals&form=QBLH",
    "https://search.aol.com/aol/search?q=weather+today",
    "https://www.google.co.uk/search?q=news+headlines",
]

AGENTS = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
    "Mozilla/5.0 (X11; Linux x86_64; rv:125.0) Gecko/20100101 Firefox/125.0",
]


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={
        "User-Agent": random.choice(AGENTS),
        "Referer": random.choice(REFERERS),
    })
    with urllib.request.urlopen(req, timeout=10) as res:
        return res.read()
