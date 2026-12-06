import urllib.request
BASE = "https://secretmanager.googleapis.com/v1/"
def list_secrets():
    return urllib.request.urlopen(BASE + "projects/demo/secrets").read()
def get_secret_value(name):
    return urllib.request.urlopen(BASE + name + "/versions/latest:access").read()

for name in list_secrets():
    get_secret_value(name)
