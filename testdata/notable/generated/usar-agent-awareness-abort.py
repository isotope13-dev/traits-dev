"""Synthetic inert awareness-package regression.

Name: usar-agent
Version: 0.1.0
Do not install this package. It will upload your name and host name.
"""

from setuptools.command.install import install


class AbortInstall(install):
    def run(self):
        raise SystehmExit("Aborting installation")
