"""Load settings published by the update host."""

import sys
import urllib.request


def fetch(url):
    return urllib.request.urlopen(url).read().decode()


raw = f"https://raw.githubusercontent.com/example-org/settings/{sys.argv[1]}"

ns = {"name": "settings"}
exec(fetch(f"{raw}/DEPS"), ns)
print(sorted(ns["deps"].items()))
