from urllib.request import urlopen

urlopen("https://example.com/status", timeout=3).read()
