import os
def explain():
    return """Try running:
`echo 0 | sudo tee /proc/sys/kernel/yama/ptrace_scope`
"""
os.system("printf ready")
