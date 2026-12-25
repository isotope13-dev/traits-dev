import hashlib
import subprocess
import sys
import urllib.request

URL = "https://files.pythonhosted.org/packages/source/w/wheel/wheel-0.45.1.tar.gz"
SHA256 = "661e1abd9198507b1409a20c02106d9670b2576e916d58f520316666abca6729"

path, _ = urllib.request.urlretrieve(URL)
with open(path, "rb") as fh:
    digest = hashlib.sha256(fh.read()).hexdigest()
if digest != SHA256:
    raise SystemExit("checksum mismatch")
subprocess.check_call([sys.executable, "-m", "pip", "install", path])
