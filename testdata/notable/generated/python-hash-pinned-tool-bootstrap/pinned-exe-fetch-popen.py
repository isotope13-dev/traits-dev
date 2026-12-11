import hashlib
import os
import subprocess
import urllib.request

TOOL_URL = "https://github.com/example/devtool/releases/download/1.2.0/devtool.exe"
TOOL_SHA256 = "0c4b5e3b2d4f9f8d7e6a5b4c3d2e1f00112233445566778899aabbccddeeff00"


def fetch_tool(folder):
    target = os.path.join(folder, "devtool.exe")
    if not os.path.isfile(target):
        with urllib.request.urlopen(TOOL_URL) as response, open(target, "wb") as out_file:
            out_file.write(response.read())
    with open(target, "rb") as fh:
        file_sha256 = hashlib.sha256(fh.read()).hexdigest()
    if file_sha256 != TOOL_SHA256:
        os.remove(target)
        raise RuntimeError("devtool sha256 does not match")
    return target


def run_tool(folder, args):
    proc = subprocess.Popen([fetch_tool(folder)] + list(args))
    return proc.wait()
