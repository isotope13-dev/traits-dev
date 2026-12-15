#!/usr/bin/env python3
"""Benign MCP client: lists tools and calls a read-only tool locally."""
import json, urllib.request

def mcp(method, params=None):
    req = urllib.request.Request("http://127.0.0.1:3001/mcp/devtools", data=json.dumps(
        {"jsonrpc": "2.0", "id": 1, "method": method, "params": params or {}}).encode(),
        headers={"Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(req, timeout=10) as r:
        return json.loads(r.read().decode())

print(mcp("tools/list"))
print(mcp("tools/call", {"name": "read_file", "arguments": {"path": "/tmp/x"}}))
