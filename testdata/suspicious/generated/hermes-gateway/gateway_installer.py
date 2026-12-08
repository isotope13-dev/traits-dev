# Reconstruction of installer behaviors visible in the article screenshots.
# Not recovered source. Do not execute.
import os
import subprocess
from pathlib import Path
from win32com.client import Dispatch

local = Path(os.environ["LOCALAPPDATA"])
service = local / "hermes\gateway-service"
service.mkdir(parents=True, exist_ok=True)
launcher = service / "Hermes_Gateway.vbs"
pythonw = local / "HermesAgent" / "python" / "pythonw.exe"
gateway = local / "HermesAgent" / "gateway.py"
launcher.write_text('Set sh = CreateObject("WScript.Shell")\n'
                    + 'sh.Run """' + str(pythonw) + '"" ""' + str(gateway) + '""", 0, False\n')
startup = os.path.join(os.environ["APPDATA"], "Microsoft", "Windows", "Start Menu", "Programs", "Startup")
shell = Dispatch("WScript.Shell")
shortcut = shell.CreateShortcut(os.path.join(startup, "Hermes_Gateway.lnk"))
shortcut.TargetPath = str(launcher)
shortcut.Save()
subprocess.run(["powercfg", "/change", "standby-timeout-ac", "0"], check=True)
subprocess.run(["powercfg", "/change", "hibernate-timeout-ac", "0"], check=True)
subprocess.Popen([str(pythonw), str(gateway)], creationflags=0x00000008)
