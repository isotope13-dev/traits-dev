import base64, ctypes, json
def _d(s):
    return base64.b64decode(s[::-1]).decode()
k32 = ctypes.windll.kernel32
for sub in [proto + "\\shell\\open\\command", proto + "\\shell\\open"]:
    pass
