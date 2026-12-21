import pytest

def test_query(backend):
    backend.execute("COPY (SELECT 1) TO PROGRAM 'echo call >> /tmp/query_calls'")
    result = backend.query("SELECT pg_read_file('/tmp/query_calls')")
    assert result == "call\n"
