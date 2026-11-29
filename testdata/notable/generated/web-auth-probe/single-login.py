import requests as client
client.post("https://login.example.org/api/v1/authn", json={"username": "demo", "password": "example"}, timeout=10)
