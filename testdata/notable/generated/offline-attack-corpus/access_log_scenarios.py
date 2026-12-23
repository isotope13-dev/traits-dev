"""Attack scenarios written to sample access logs."""

from simulator.model import Attack

PAYLOADS = (
    "/search?q=%22%3E%3Csvg%20onload%3Dalert(1)%3E",
    "/search?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E",
    "/books?id=1%3BSELECT%20SLEEP(5)",
)

SCENARIOS = [
    Attack(id="scan", expected_rules=("WEB-001",)),
    Attack(id="injection", expected_rules=("WEB-002",)),
    Attack(id="guessing", expected_rules=("SSH-001",)),
]


def render(rec, when, source):
    for target in PAYLOADS:
        rec.append(f'{source} - - [{when}] "GET {target} HTTP/1.1" 400 153')
