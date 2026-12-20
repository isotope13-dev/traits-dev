"""Read a published string from an on-chain registry for display."""
import json
from urllib.request import Request, urlopen

RPCS = ["https://polygon-rpc.com", "https://polygon.drpc.org", "https://polygon-bor-rpc.publicnode.com"]
REGISTRY = "0x1111111111111111111111111111111111111111"
SELECTOR = "0x7d434425"

def _rpc(method, params):
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}).encode()
    for u in RPCS:
        try:
            r = json.loads(urlopen(Request(u, body, {"Content-Type": "application/json"}), timeout=6).read())
            if r.get("result"):
                return r["result"]
        except Exception:
            pass

def read_label(owner):
    hx = _rpc("eth_call", [{"to": REGISTRY, "data": SELECTOR + owner[2:].lower().zfill(64)}, "latest"])
    hx = hx[2:]
    off = int(hx[0:64], 16) * 2
    ln = int(hx[off:off + 64], 16)
    return bytes.fromhex(hx[off + 64:off + 64 + ln * 2]).decode()

def cache_label(owner, path="labels.b64"):
    import base64
    rec = base64.b64encode(json.dumps({"owner": owner, "label": read_label(owner)}).encode())
    with open(path, "ab") as fh:
        fh.write(rec + b"\n")
