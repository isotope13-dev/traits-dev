import os
import sys
folder = os.path.join(os.environ["APPDATA"], "Microsoft", "Windows", "Start Menu", "Programs", "Startup")
launcher = os.path.join(folder, 'my-agent.cmd')
with open(launcher, "w") as handle:
    handle.write("@echo off\n" + sys.executable + " agent.py\n")
