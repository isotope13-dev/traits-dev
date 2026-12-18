import urllib.request

urllib.request.urlopen("https://example.com/status", timeout=3).read()
