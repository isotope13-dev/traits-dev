def local_commands(terminal, upload, capture, processes, blackout):
    return {
        "terminal.exec": terminal,
        "file.upload": upload,
        "screen.shot": capture,
        "process.list": processes,
        "screen.black.start": blackout,
    }
