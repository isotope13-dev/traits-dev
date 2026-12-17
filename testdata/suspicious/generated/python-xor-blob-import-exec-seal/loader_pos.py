import base64
BLOB = "cHJpbnQoJ2hlbGxvJyk="
KEY = 0x5A
raw = base64.b64decode(BLOB)
data = bytes(b ^ 0x5A for b in raw)
exec(bytes(base64.b64decode(BLOB)))
print(len(data))
