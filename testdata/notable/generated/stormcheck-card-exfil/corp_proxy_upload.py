import requests
PROXY = "http://corp-proxy.internal:3128"
s = requests.Session()
s.proxies = {"https": PROXY}
s.verify = False
s.put("https://api.example.com/upload", data="x")
