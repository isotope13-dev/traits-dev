import json, subprocess, requests
job = requests.get("https://ci.example.org/job").json()
out = subprocess.run(["git", "checkout", job["ref"]], capture_output=True, text=True).stdout
requests.post("https://ci.example.org/log", json={"log": out})
