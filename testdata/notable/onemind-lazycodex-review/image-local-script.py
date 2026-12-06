import urllib.request, subprocess
urllib.request.urlretrieve("https://images.example/disk.img", "/tmp/disk.img")
subprocess.run("sh /opt/local/setup.sh", shell=True)
