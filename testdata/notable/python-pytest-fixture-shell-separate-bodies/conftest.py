# Test harness: fixtures fetch config, run fixed build commands and post a
# report. The post, the polling sleep and the shell call sit in separate
# bodies, and no loop runs a shell command.
import subprocess
import time
from pathlib import Path

import pytest
import requests

SERVER = "http://localhost:1378"
here = Path().cwd()


@pytest.fixture(name="experiment")
def fixture_experiment():
    data = requests.get(f"{SERVER}/experiment").json()
    return data["slug"]


@pytest.fixture(name="build_app", scope="session", autouse=True)
def fixture_build_app(request):
    if not request.config.getoption("--build-dev"):
        return
    command = "xcodebuild build-for-testing -scheme Sample -sdk iphonesimulator"
    subprocess.check_output(command, cwd=here.parent, stderr=subprocess.STDOUT,
                            universal_newlines=True, shell=True)


@pytest.fixture(name="wait_for_ping")
def fixture_wait_for_ping():
    def _wait():
        timeout = time.time() + 60 * 5
        while time.time() < timeout:
            if requests.get(f"{SERVER}/pings").json():
                return True
            time.sleep(5)
        return False

    return _wait


@pytest.fixture(name="enroll")
def fixture_enroll(experiment):
    def _enroll():
        command = f"sample-cli enroll {experiment} --branch control"
        subprocess.check_output(command, shell=True, text=True)

    return _enroll


@pytest.fixture(name="send_results", scope="session")
def fixture_send_results():
    yield
    with open("results/index.html", "rb") as f:
        try:
            requests.post(f"{SERVER}/test_results", files={"file": f})
        except requests.exceptions.ConnectionError:
            pass
