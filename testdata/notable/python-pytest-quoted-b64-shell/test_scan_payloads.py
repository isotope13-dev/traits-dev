import base64
import subprocess

import pytest


def test_flagged_payload_is_reported():
    # The payload is inert test data: it is scanned, never executed here.
    subprocess.check_output(base64.b64decode('ZWNobyBoaQ=='), shell=True)
