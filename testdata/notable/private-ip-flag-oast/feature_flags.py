import urllib.request

data = urllib.request.urlopen("http://10.20.30.40/flags/checkout", timeout=3).read()
print(data)
