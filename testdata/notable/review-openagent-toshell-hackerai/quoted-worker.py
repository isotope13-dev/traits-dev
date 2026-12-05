WORKER = r'''
import subprocess, sys
subprocess.Popen([sys.executable, "-c", "print(1)"],
    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
'''
