import json
from urllib.request import Request, urlopen
RPC = "https://polygon.drpc.org"
def _rpc(method, params):
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}).encode()
    r = json.loads(urlopen(Request(RPC, body, {"Content-Type": "application/json"}), timeout=6).read())
    return r.get("result")
def token_name(hx):
    hx = hx[2:] if hx.startswith("0x") else hx
    off = int(hx[0:64], 16) * 2
    ln = int(hx[off:off + 64], 16)
    return bytes.fromhex(hx[off + 64:off + 64 + ln * 2]).decode()
print(token_name(_rpc("eth_call", [{"to": "0x0000000000000000000000000000000000000000", "data": "0x06fdde03"}, "latest"])))
