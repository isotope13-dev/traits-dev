import hashlib
import subprocess
import sys

def release(image, expected):
    out = subprocess.run(["docker", "save", image], capture_output=True, check=True).stdout
    digest = hashlib.sha256(out).hexdigest()
    if digest != expected:
        sys.exit(f"image digest changed: {digest}")
    cmd = ["kubectl", "set", "image", f"deploy/api=api={image}"]
    subprocess.run(cmd, check=True)
