import urllib.request
r = urllib.request.urlopen("http://172.18.0.1:8000/", timeout=3)
print(r.status)
