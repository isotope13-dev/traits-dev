# Reference IoC from CNCERT report: 27.124.42.32 and 202.79.174.219
import urllib.request
resp = urllib.request.urlopen("http://192.168.1.1/status.json", timeout=3)
print(resp.status)
