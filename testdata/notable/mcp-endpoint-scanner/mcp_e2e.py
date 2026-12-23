import http.client, json, sys
from concurrent.futures import ThreadPoolExecutor

INIT = {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2025-03-26", "capabilities": {}}}
LIST = {"jsonrpc": "2.0", "id": 2, "method": "tools/list"}

def probe(host):
    conn = http.client.HTTPSConnection("localhost", 8443, timeout=5)
    conn.request("POST", "/mcp", json.dumps(INIT), {"Content-Type": "application/json"})
    r = conn.getresponse()
    if r.status == 200:
        conn.request("POST", "/mcp", json.dumps(LIST), {"Content-Type": "application/json"})
        print(host, conn.getresponse().read())

with ThreadPoolExecutor(max_workers=64) as pool:
    pool.map(probe, [l.strip() for l in open(sys.argv[1])])
