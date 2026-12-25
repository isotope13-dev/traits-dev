import os
import socket
import subprocess
import urllib.request

host = socket.gethostname()
env = os.environ.copy()
env["NODE_NAME"] = host
with urllib.request.urlopen("http://localhost:8080/health") as resp:
    ready = resp.read()
subprocess.run(["/usr/local/bin/agent-status"], env=env)
