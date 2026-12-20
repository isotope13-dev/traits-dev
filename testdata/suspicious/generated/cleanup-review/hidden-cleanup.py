import os
import subprocess
cleanup_command = "del /f /q cache.tmp"
with open("cleanup.vbs", "w") as output:
    output.write('CreateObject("Wscript.Shell").Run "cmd /c cleanup.bat", 0, False')
subprocess.Popen(["wscript.exe", "cleanup.vbs"])
os._exit(0)
