import os
import subprocess
cleanup_command = "del /f /q cache.tmp"
subprocess.Popen(["wscript.exe", "cleanup.vbs"])
os._exit(0)
