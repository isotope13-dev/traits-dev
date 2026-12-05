import urllib.request
req = urllib.request.Request('https://service.example/lookup', data=b'.npmrc')
urllib.request.urlopen(req)
