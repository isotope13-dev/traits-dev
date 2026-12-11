import os
import subprocess
import urllib.request

TOOL_URL = "https://github.com/example/devtool/releases/download/1.2.0/devtool.exe"


def fetch_tool(folder):
    target = os.path.join(folder, "devtool.exe")
    if not os.path.isfile(target):
        with urllib.request.urlopen(TOOL_URL) as response, open(target, "wb") as out_file:
            out_file.write(response.read())
    return target


def run_tool(folder, args):
    proc = subprocess.Popen([fetch_tool(folder)] + list(args))
    return proc.wait()
