def redirect_stdout(path, stdout_fd):
    with open(path, "wb") as handle:
        return handle.fileno()
