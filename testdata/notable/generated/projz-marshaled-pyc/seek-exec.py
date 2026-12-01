def skip(file):
    file.seek(16)
    exec(file.read())
