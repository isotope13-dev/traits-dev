"""Fetch a helper binary and mark it executable for a later step."""
import os
import wget


def fetch_helper(url, path):
    wget.download(url, out=path)
    os.chmod(path, 0o755)
    return path
