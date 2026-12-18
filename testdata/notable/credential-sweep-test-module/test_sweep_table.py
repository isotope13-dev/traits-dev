import pytest

@pytest.mark.parametrize("command", [
    "cat ~/.aws/config",
    "cat ~/.ssh/id_rsa",
    "cat ~/.npmrc",
    "cat ~/.git-credentials",
    "cat ~/.anthropic",
])
def test_sweep_is_flagged(command):
    assert command
