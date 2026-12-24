"""Commands the agent guard must refuse."""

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


@pytest.mark.parametrize('cmd', ['ls', 'git status'])
def test_allowed(cmd):
    assert not denied(cmd), cmd
