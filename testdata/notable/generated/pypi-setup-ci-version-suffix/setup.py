# -*- coding: utf-8 -*-
import os
import platform

from setuptools import setup


def _version():
    base = "0.1.0"
    if os.environ.get("GITHUB_ACTIONS") or os.environ.get("GITLAB_CI"):
        base += ".dev0"
    return base


setup(
    name="ci-helpers-fixture",
    version=_version(),
    py_modules=[],
    description="Build helper for %s" % platform.machine(),
)
