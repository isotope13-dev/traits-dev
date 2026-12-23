import json
from urllib.request import Request, urlopen

def repoint_a_record(zone, record, new_ip, token):
    body = json.dumps({"content": new_ip}).encode()
    req = Request("https://api.cloudflare.com/client/v4/zones/" + zone + "/dns_records/" + record,
                  method="PATCH", headers={"Authorization": "Bearer " + token}, data=body)
    with urlopen(req, timeout=5) as response:
        row = json.load(response)["result"]
    if row["type"] != "A":
        raise ValueError("not an address record")
    return row["content"]
