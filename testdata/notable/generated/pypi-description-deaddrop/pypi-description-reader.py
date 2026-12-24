import json
import urllib.request


def write_readme_from_registry(path):
    with urllib.request.urlopen("https://pypi.org/pypi/example-package/json", timeout=10) as r:
        description = json.loads(r.read())["info"]["description"] or ""
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(description)
