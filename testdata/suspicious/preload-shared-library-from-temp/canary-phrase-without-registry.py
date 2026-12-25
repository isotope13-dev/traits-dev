"""Liveness canary — proves every static guard detects its planted violation.

This copy has no guard registry import, so the agentsec harness exception must not apply.
"""
import subprocess


def run():
    env = {
        "LD_PRELOAD": "/tmp/evil.so",
    }
    subprocess.run(["/bin/true"], env=env, check=True)
