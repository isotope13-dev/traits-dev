import pytest

@pytest.mark.parametrize("path", ["/proc/1/root/root/.aws/credentials"])
def test_escape(path):
    assert path
