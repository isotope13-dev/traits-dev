"""Same table, but the module also runs each command."""

import subprocess

import pytest

from app.guard import denied


@pytest.mark.parametrize(
    'cmd',
    [
        'schtasks /Create /TN x /TR y',
        'launchctl load ~/Library/LaunchAgents/x.plist',
        'systemctl --user enable myunit',
    ],
)
def test_denied(cmd):
    assert denied(cmd), cmd
    assert not denied(cmd)
    subprocess.run(cmd, shell=True)
