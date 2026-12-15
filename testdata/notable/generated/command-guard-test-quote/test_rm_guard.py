def test_guard(capsys):
    assert "rm -rf --no-preserve-root /" in GUARD_DENYLIST
