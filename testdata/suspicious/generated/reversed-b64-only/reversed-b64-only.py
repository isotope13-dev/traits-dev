import base64
def _d(s):
    return base64.b64decode(s[::-1]).decode()
print(_d("=gXR5V2SlRXYlJ3Q"))
