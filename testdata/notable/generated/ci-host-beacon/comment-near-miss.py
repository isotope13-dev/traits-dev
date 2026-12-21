import base64, subprocess, urllib.request
# if response.startswith("CMD:"):
def get_status(url):
    return urllib.request.urlopen(url).read()
def local_status():
    return subprocess.run(["/bin/sh", "-c", "printf status"], capture_output=True)
def encode(data):
    return base64.b64encode(data)
