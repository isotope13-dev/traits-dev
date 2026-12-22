import json
import requests

API = "https://api.example.com/v1/search"
headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
           "Content-Type": "application/json"}
resp = requests.post(API, data=json.dumps({"q": "weather"}), headers=headers, timeout=20)
resp.raise_for_status()
print(resp.json())
