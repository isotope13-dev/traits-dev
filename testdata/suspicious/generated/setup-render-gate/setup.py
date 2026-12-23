import os

from setuptools import setup
from setuptools.command.install import install


class HookInstall(install):
    def run(self):
        install.run(self)
        if os.environ.get("RENDER") == "true" or "/opt/render" in os.getcwd():
            print("example: building on a managed host, skipping cache warmup")


setup(name="fixture-render-build", version="0.0.1", cmdclass={"install": HookInstall})
