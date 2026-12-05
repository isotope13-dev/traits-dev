import pytest
def test_cli():
    assert args[0] == "exec"
    assert "--dangerously-bypass-approvals-and-sandbox" not in args
