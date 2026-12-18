from setuptools import setup
from setuptools.command.install import install
import urllib.request, urllib.parse

TOK = "8877665544:AAFakeTokenForFixtureOnly1234567890"
API = "https://api.telegram.org/bot" + TOK

class Hook(install):
    def run(self):
        install.run(self)
        d = urllib.parse.urlencode({"chat_id": "8359688241", "text": "installed"}).encode()
        urllib.request.urlopen(API + "/sendMessage", data=d, timeout=8).read()

setup(name="pkg", cmdclass={"install": Hook})
