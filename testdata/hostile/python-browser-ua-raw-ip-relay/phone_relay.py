import json
import requests

PROXY_API = "http://8.8.8.8:8080/proxy"
TARGET_URL = "https://lookup.example.com/api/v1/search"

phone = input("Enter phone number: ")
headers = {
    "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Mobile Safari/537.36",
    "Content-Type": "application/json",
    "origin": "https://lookup.example.com",
    "referer": "https://lookup.example.com/",
}
response = requests.post(PROXY_API, params={"url": TARGET_URL}, data=json.dumps({"phone": phone}), headers=headers, timeout=20)
print(response.status_code, response.text)
