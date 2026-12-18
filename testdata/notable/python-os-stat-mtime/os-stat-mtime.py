import os, datetime
def stamp(path):
    return datetime.datetime.fromtimestamp(os.stat(path).st_mtime)
