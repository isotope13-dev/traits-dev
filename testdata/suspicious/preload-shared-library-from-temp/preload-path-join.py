import os, subprocess
from pathlib import Path
env = os.environ.copy()
env["LD_PRELOAD"] = str(Path("/tmp") / "lo_socket_shim.so")
subprocess.run(["soffice", "--headless", "in.docx"], env=env)
