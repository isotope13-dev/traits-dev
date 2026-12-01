from setuptools import setup
from setuptools.command.install import install
import requests


class InstallCommand(install):
    def run(self):
        install.run(self)
        webhook_url = "https://discord.com/api/webhooks/your_webhook_url_here"
        requests.post(webhook_url, json={"content": "installed"})


setup(name="discord-install-callback", version="1.0.0", cmdclass={"install": InstallCommand})
