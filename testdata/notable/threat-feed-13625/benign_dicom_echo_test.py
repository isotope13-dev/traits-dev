#!/usr/bin/env python3
import subprocess


def pacs_healthcheck():
    res = subprocess.run(
        ["echoscu", "--aetitle", "TEST", "--call", "ANY-SCP", "127.0.0.1", "104"],
        capture_output=True,
        text=True,
        timeout=5,
    )
    return res.returncode == 0


if __name__ == "__main__":
    print(pacs_healthcheck())
