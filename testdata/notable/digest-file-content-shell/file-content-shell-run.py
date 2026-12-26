import subprocess
payload = open("stage.sh").read()
subprocess.run(payload, shell=True)
