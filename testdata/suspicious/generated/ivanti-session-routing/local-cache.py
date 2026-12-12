import requests
unused = requests.Session()
class LocalCache:
    def get(self, key, headers=None):
        return key, headers
client = LocalCache()
url = "/dana-na/auth/url_default/welcome.cgi"
client.get(url, headers={"X-DSCGI-PATH": "/home/webserver/htdocs/dana/fb/smb/wu.cgi"})
client.get(url, headers={"X-DSCGI-PATH": "/home/runtime/tmp/diagnostic"})
