import psutil
for proc in psutil.process_iter():
    env = proc.environ()
    if any("TOKEN" in k for k in env):
        print(proc.pid)
