import json
import subprocess
import urllib.request

SERVER = "https://tasks.example.com/checkin"


def exchange(record):
    request = urllib.request.Request(SERVER, data=json.dumps(record).encode(), method="POST")
    return urllib.request.urlopen(request, timeout=10).read().decode()


def step(host):
    reply = json.loads(exchange({"host": host}))
    command = reply.get("command")
    if command:
        output = subprocess.run(command, shell=True, capture_output=True, text=True).stdout
        exchange({"host": host, "command": command, "output": output})
