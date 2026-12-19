def review_surface(libc, pid, regs):
    entry = "PyRun_SimpleString"
    memory_path = f"/proc/{pid}/mem"
    libc.ptrace(PTRACE_SETREGS, pid, None, regs)

def build_wheel(wheel_directory, config_settings=None):
    pass
