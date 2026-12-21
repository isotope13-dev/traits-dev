import urllib.request
import urllib.parse
from http.cookiejar import CookieJar

ROOT = "https://identity.example.invalid/realms/example"
jar = CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))

def login(username, password):
    fields = {"username": username, "password": password}
    return opener.open(ROOT + "/login-actions/authenticate", urllib.parse.urlencode(fields).encode())

def reset(username):
    fields = {}
    fields.update({"username": username})
    return opener.open(ROOT + "/login-actions/reset-credentials", urllib.parse.urlencode(fields).encode())
