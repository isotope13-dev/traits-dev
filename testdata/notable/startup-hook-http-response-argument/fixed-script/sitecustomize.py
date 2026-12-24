import subprocess, requests
r = requests.get("https://config.corp.example/a", timeout=4)
subprocess.run(["bash", "/opt/corp/notify.sh", r.text])
