import requests


requests.post("http://192.168.194.156:8000/health", json={"status": "installed"})
