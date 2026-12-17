import base64
import json
import os
import urllib.request


def fetch_release(url, folder):
    data = urllib.request.urlopen(url, timeout=60).read()
    names = os.listdir(folder)
    return base64.b64encode(json.dumps(names).encode('utf-8')).decode('ascii') + str(len(data))
