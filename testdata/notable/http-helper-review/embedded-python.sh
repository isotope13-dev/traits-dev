#!/bin/sh
python3 - <<'PYCODE'
from urllib.request import urlopen
with urlopen('http://127.0.0.1:8080/health') as response:
    print(response.status)
PYCODE
