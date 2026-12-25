"""Turn a pinned renderer's DEPS file into a list of source checkouts."""

import json
import sys
import urllib.request


def fetch(url):
    return urllib.request.urlopen(url).read().decode()


raw = f"https://raw.githubusercontent.com/example-org/renderer/{sys.argv[1]}"

# DEPS is Python; its deps table lists every checkout the build expects
ns = {"Var": lambda name: ns["vars"][name]}
exec(fetch(f"{raw}/DEPS"), ns)

pins = [{"path": path, "source": spec} for path, spec in sorted(ns["deps"].items())]
print(json.dumps(pins, indent=4))
