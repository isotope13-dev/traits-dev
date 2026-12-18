"""Client for the b1twallet.org price feed."""
import json, urllib.request

def price(symbol):
    with urllib.request.urlopen("https://b1twallet.org/api/price?s=" + symbol, timeout=3) as r:
        return json.loads(r.read())
