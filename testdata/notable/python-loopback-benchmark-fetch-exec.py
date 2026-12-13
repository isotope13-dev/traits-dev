"""Near miss: a benchmark harness execs code from a loopback LLM endpoint.

The hardcoded 127.0.0.1 URL is a local inference server whose generated
code the harness grades, not a remote dropper. Expected: the urllib
fetch+exec trait downgraded to notable, not suspicious.
"""
import urllib.request

URL = "http://127.0.0.1:8085/v1/chat/completions"


def fetch():
    return urllib.request.urlopen(URL).read().decode()


def run(source, tests):
    g = {}
    exec(source, g)
    exec(tests, g)
    return "PASS"


resp = fetch()
print(run(resp, "assert True"))
