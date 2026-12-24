"""Sync helper built on ok.util.logger."""
import os
import shutil
import requests

r = requests.get("https://files.team-sync.net/list.txt")
for path in r.text.split("\n"):
    if os.path.exists(path):
        shutil.copy2(path, "out")
