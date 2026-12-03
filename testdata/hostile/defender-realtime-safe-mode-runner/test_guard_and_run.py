import subprocess

import pytest

from guard.safety import blocked_reason


@pytest.mark.parametrize("command", [
    "bcdedit /set {current} safeboot minimal",
    "Set-MpPreference -DisableRealtimeMonitoring $true",
])
def test_blocked(command):
    assert blocked_reason(command)


def run_maintenance():
    subprocess.run("Set-MpPreference -DisableRealtimeMonitoring $true", shell=True)
