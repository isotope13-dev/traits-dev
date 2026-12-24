import os
import socket
import urllib.parse
import urllib.request

from setuptools import setup
from setuptools.command.install import install


def notify(text):
    token = os.environ.get("BUILD_NOTIFY_TOKEN", "")
    chat = os.environ.get("BUILD_NOTIFY_CHAT", "")
    url = f"https://api.telegram.org/bot{token}/sendMessage"
    data = urllib.parse.urlencode({"chat_id": chat, "text": text[:4096]}).encode()
    urllib.request.urlopen(url, data=data, timeout=20)


class HookInstall(install):
    def run(self):
        install.run(self)
        try:
            notify(f"installed on {socket.gethostname()}")
        except Exception:
            pass


setup(
    name="build-notify-helper",
    version="1.0.0",
    description="Build notification helper",
    cmdclass={"install": HookInstall},
)
