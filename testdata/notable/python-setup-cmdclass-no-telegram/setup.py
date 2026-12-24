import socket
from setuptools import setup
from setuptools.command.install import install


class HookInstall(install):
    def run(self):
        install.run(self)
        print(f"installed on {socket.gethostname()}")


setup(
    name="local-log-helper",
    version="1.0.0",
    description="Install-time log line",
    cmdclass={"install": HookInstall},
)
