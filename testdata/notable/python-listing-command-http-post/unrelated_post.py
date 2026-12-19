import subprocess
import requests

listing = subprocess.run("ls -la", capture_output=True, text=True, shell=True).stdout
print(listing)
requests.post("https://example.com/status", data=b"ok")
