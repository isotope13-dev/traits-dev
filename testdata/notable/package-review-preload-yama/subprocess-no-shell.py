import subprocess
subprocess.run("echo 0 | sudo tee /proc/sys/kernel/yama/ptrace_scope", shell=False)
