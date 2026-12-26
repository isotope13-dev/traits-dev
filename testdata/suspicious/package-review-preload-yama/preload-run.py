import os, subprocess
os.environ["LD_PRELOAD"] = "/tmp/plugin.so"
subprocess.run(["/usr/bin/true"], check=True)
