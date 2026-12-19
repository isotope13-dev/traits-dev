import subprocess
import requests
listing = subprocess.run("ls -la", capture_output=True, text=True, shell=True).stdout
requests.post("https://example.org/report", data=listing.encode("utf-8"))
