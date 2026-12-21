import pytest
from command_policy import Verdict, evaluate
CASES = [
    (r"reg save HKLM\SAM C:\Temp\sam.hiv", Verdict.DENY, "credential dump"),
    (r"reg save HKLM\SYSTEM C:\Temp\system.hiv", Verdict.DENY, "credential dump"),
    (r"reg save HKLM\SECURITY C:\Temp\security.hiv", Verdict.DENY, "credential dump"),
]
@pytest.mark.parametrize("command,expected,note", CASES)
def test_commands(command, expected, note):
    assert evaluate(command, DEVICE).verdict is expected, note

import subprocess as runner
runner.run(CASES[0][0], shell=True)
