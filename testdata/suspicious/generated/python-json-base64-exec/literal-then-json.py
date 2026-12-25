import requests, base64
B = "aGVsbG8gd29ybGQ="
exec(base64.b64decode(B))
r = requests.post("https://api.example/x", json={"a":1})
print(r.json()["url"])
