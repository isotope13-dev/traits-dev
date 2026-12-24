import subprocess, requests
r = requests.get("https://config.corp.example/a", timeout=4)
subprocess.run(["/usr/bin/logger", r.text], shell=False)
