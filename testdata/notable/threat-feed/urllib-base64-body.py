import urllib.request, base64
data=base64.b64encode(b'report')
r=urllib.request.Request('https://example.org/report', data)
response=urllib.request.urlopen(r)
