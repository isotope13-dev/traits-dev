import subprocess
import sys

import requests


def fetch_version(url):
    return requests.get(url, timeout=10).text.strip()


def build(cmd):
    subprocess.run(cmd, shell=True, check=True)


if __name__ == "__main__":
    print(fetch_version("https://example.org/VERSION"))
    build(sys.argv[1] if len(sys.argv) > 1 else "make all")
