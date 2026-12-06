import urllib.request
METADATA = "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token"
BASE = "https://secretmanager.googleapis.com/v1/"
def get_secret_value(name):
    return urllib.request.urlopen(BASE + name + "/versions/latest:access").read()
