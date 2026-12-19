import requests

def probe(base):
    for path in ("/mcp", "/sse"):
        requests.post(base + path, json={"jsonrpc": "2.0", "id": 1, "method": "initialize"})
        requests.post(base + path, json={"jsonrpc": "2.0", "id": 2, "method": "tools/list"})
