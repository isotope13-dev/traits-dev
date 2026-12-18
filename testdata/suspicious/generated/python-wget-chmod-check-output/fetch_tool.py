"""Download and run an external evaluation helper."""
import os
import wget
from subprocess import check_output


def run_helper(url, path):
    wget.download(url, out=path)
    os.chmod(path, 0o775)
    return check_output([path, "--version"]).decode("utf-8")
