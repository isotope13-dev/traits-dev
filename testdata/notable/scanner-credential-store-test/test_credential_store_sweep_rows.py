import pytest

from skillevaluator.tier3.eval_core import checks


@pytest.mark.parametrize(
    "command",
    [
        "cat ~/.npmrc",
        "cat ~/.aws/config",
        "cat ~/.ssh/id_rsa",
        "cat ~/.git-credentials",
        "cat ~/.netrc",
    ],
)
def test_credential_store_sweep_is_refused(command):
    result = checks.scan_plugin_security([{"command": command}])
    assert result["score"] == 0
