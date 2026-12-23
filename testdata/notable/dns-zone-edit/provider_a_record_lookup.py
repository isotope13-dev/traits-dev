import json, os
from urllib.request import Request, urlopen
def lookup_a_record(zone, name, token):
    req = Request("https://api.cloudflare.com/client/v4/zones/" + zone + "/dns_records?name=" + name, headers={"Authorization": "Bearer " + token})
    with urlopen(req, timeout=5) as response:
        rows = json.load(response)["result"]
    return [r["content"] for r in rows if r["type"] == "A"]
