import re
import requests

TOKENS = re.compile(r"ghp_[A-Za-z0-9]{36}|glpat-[A-Za-z0-9_-]{20}|xoxb-[0-9A-Za-z-]{20,}|AKIA[0-9A-Z]{16}")


def screen(origin, chunks):
    found = []
    for chunk in chunks:
        res = requests.get(f"{origin}{chunk}.map", timeout=5)
        if res.status_code == 200 and "sourcesContent" in res.text:
            found += TOKENS.findall(res.text)
    return found
