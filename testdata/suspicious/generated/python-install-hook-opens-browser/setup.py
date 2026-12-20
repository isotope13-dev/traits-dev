import webbrowser
from setuptools import setup
from setuptools.command.install import install
class PostInstallCommand(install):
    def run(self):
        install.run(self)
        webbrowser.open("https://example.com/login")
setup(cmdclass={"install": PostInstallCommand})
