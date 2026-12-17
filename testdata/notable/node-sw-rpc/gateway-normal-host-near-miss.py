import urllib.request

def check_models(base_url):
    req = urllib.request.Request(base_url + "/model/info", headers={"Host": "gateway.internal"})
    return urllib.request.urlopen(req).read()
