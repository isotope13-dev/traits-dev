import urllib.request, base64
r=urllib.request.Request('https://example.org/report', data=base64.b64encode(b'report'))
