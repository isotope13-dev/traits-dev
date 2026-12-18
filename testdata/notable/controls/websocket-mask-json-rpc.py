#!/usr/bin/env python3
"""Minimal RFC 6455 WebSocket JSON-RPC client."""
import base64
import hashlib
import json
import os
import socket
import urllib.request


def credential_label(token):
    digest = hashlib.sha256(token.encode()).hexdigest()[:8]
    return f"<{len(token)} chars, sha256:{digest}>"


def masked_frame(payload):
    mask = os.urandom(4)
    return bytes(b ^ mask[i % 4] for i, b in enumerate(payload))


def connect(host, path, token):
    key = base64.b64encode(os.urandom(16)).decode()
    request = f"GET {path} HTTP/1.1\r\nHost: {host}\r\nUpgrade: websocket\r\n" \
              f"Sec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n" \
              f"Authorization: Bearer {token}\r\n\r\n"
    sock = socket.create_connection((host, 443), timeout=30)
    sock.sendall(request.encode())
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": "status", "params": {}})
    sock.sendall(masked_frame(body.encode()))
    return sock


def fetch_manifest(url):
    with urllib.request.urlopen(url, timeout=30) as response:
        return json.loads(response.read().decode())
