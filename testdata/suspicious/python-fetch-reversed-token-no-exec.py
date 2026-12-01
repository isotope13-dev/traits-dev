import base64
from urllib.request import urlopen

token = base64.b64decode("=QjM0EjM"[::-1]).decode()
print(urlopen("https://example.invalid/status?token=" + token).read().decode())
