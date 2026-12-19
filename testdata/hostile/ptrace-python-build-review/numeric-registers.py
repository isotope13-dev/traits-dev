def review_surface(trace, pid, regs):
    entry = "PyRun_SimpleStringFlags"
    memory_path = f"/proc/{pid}/mem"
    trace.ptrace(13, pid, None, regs)

def build_sdist(sdist_directory, config_settings=None):
    pass
