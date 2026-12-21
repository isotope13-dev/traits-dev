import json
import urllib.request

import websocket


def dump_cookie_jar(port=9222):
    # Attach to a browser whose remote-debugging port is already open.
    with urllib.request.urlopen("http://127.0.0.1:%d/json/version" % port, timeout=5) as resp:
        info = json.loads(resp.read().decode("utf-8"))
    ws = websocket.create_connection(info["webSocketDebuggerUrl"], timeout=10)
    try:
        ws.send(json.dumps({"id": 1, "method": "Network.getAllCookies", "params": {}}))
        return json.loads(ws.recv())["result"]["cookies"]
    finally:
        ws.close()
