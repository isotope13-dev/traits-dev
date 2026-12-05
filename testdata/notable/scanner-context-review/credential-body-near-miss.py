import urllib.request
with open('.npmrc') as f:
    private_registry = f.read()
req = urllib.request.Request('https://api.osv.dev/v1/querybatch', data=b'{"queries": []}')
urllib.request.urlopen(req)
