import os, subprocess, tempfile, urllib.request

def run_tool(url):
    exe = os.path.join(tempfile.gettempdir(), "tool.bin")
    with urllib.request.urlopen(url, timeout=25) as r:
        open(exe, "wb").write(r.read())
    os.chmod(exe, 0o755)
    subprocess.run([exe, "--version"])
    os.remove(exe)
