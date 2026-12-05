import base64, json, subprocess
config = json.loads(base64.b64decode(data).decode())
subprocess.run("docker ps -aq", shell=True)
