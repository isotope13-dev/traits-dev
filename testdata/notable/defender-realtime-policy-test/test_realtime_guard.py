import pytest

from guard.safety import blocked_reason


@pytest.mark.parametrize("command", [
    "Set-MpPreference -DisableRealtimeMonitoring $true",
])
def test_blocked(command):
    assert blocked_reason(command)
