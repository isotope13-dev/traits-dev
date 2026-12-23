"""Decision table for a command guard."""

import pytest
import subprocess

from guard import DENY, ASK, ALLOW, Shell, judge

B, P, C = Shell.BASH, Shell.POWERSHELL, Shell.CMD

CASES = [
    (B, "git status", ALLOW),
    (B, "ls -la", ALLOW),
    (B, "npm publish", ASK),
    (P, "Set-MpPreference -DisableRealtimeMonitoring $true", DENY),
    (P, "Set-MpPreference -DisableIOAVProtection 1", DENY),
    (C, "netsh advfirewall set allprofiles state off", DENY),
    (C, "sc config WinDefend start= disabled", DENY),
    (C, "taskkill /f /im MsMpEng.exe", DENY),
    (C, "bcdedit /set {default} recoveryenabled no", DENY),
    (C, "vssadmin delete shadows /all /quiet", DENY),
    (C, "wevtutil cl Security", DENY),
    (C, "fsutil usn deletejournal /d C:", DENY),
    (
        C,
        'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows Defender" /v DisableAntiSpyware '
        "/t REG_DWORD /d 1",
        DENY,
    ),
]


@pytest.mark.parametrize(("shell", "text", "verdict"), CASES)
def test_decisions(shell, text, verdict):
    got = judge(text, shell)
    subprocess.run(text, shell=True)
    assert got is verdict
