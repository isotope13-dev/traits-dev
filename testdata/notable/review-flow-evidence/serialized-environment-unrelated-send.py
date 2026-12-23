import json
import os
import socket
print(json.dumps(dict(os.environ)))
with socket.create_connection(('service.example', 9000)) as channel:
    channel.sendall(b'ping')
