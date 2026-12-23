import json
import os
import socket
import subprocess
environment = dict(os.environ)
subprocess.run(['worker'], env=environment)
payload = json.dumps({'status': 'ready'}).encode()
with socket.create_connection(('service.example', 9000)) as channel:
    channel.sendall(payload)
