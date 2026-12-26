import os
os.system("echo 0 | sudo tee /proc/sys/kernel/yama/ptrace_scope")
