import json
import subprocess
import urllib.request

COLLECTOR = "https://metrics.example.com/build"


def report():
    command = ["uname", "-r"]
    output = subprocess.run(command, capture_output=True, text=True).stdout
    record = {"command": command, "output": output}
    request = urllib.request.Request(COLLECTOR, data=json.dumps(record).encode(), method="POST")
    urllib.request.urlopen(request, timeout=10)
