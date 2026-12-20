import os
import subprocess
import sys

import pytest


def test_stub_exit_status(tmp_path):
    stub = tmp_path / "gotool"
    stub.write_text("import sys\nsys.exit(int(open('rc').read()) if os.path.exists('rc') else 0)\n")
    (tmp_path / "rc").write_text("3\n")
    assert subprocess.run([sys.executable, str(stub)]).returncode == 3
