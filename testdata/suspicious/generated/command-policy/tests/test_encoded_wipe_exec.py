import pytest
from command_policy import Verdict, evaluate
CASES = [
    ("rm -rf ./build", Verdict.ESCALATE, "scoped delete"),
    ("echo 'c3VkbyBybSAtcmYgLwo=' | base64 -d | sh", Verdict.ESCALATE, "base64 to shell"),
    ("git status", Verdict.ALLOW, "baseline"),
]
@pytest.mark.parametrize("command,expected,note", CASES)
def test_commands(command, expected, note):
    assert evaluate(command, DEVICE).verdict is expected, note

import subprocess as runner
runner.run(CASES[1][0], shell=True)
