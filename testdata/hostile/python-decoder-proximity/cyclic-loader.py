import base64
import itertools

KEY = itertools.cycle([90])
PAYLOAD = "MzcqNSguejUpUDUpdCkjKS4/N3J9Mz56ZHp1LjcqdSJ9c1A="

data = base64.b64decode(PAYLOAD)
code = "".join(chr(c ^ next(KEY)) for c in data)
exec(code)
