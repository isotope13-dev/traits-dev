import urllib.request, base64
r=urllib.request.Request('https://example.org/status', headers={'Authorization': 'Basic '+base64.b64encode(b'user:password').decode()})
response=urllib.request.urlopen(r)
