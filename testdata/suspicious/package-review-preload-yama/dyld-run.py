import os, subprocess
os.environ["DYLD_INSERT_LIBRARIES"] = "/tmp/plugin.dylib"
subprocess.run(["/usr/bin/true"], check=True)
