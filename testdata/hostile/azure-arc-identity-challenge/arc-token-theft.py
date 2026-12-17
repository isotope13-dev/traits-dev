# Inert static fixture: replays an Azure Arc HIMDS challenge with a local key file.
import urllib.error
import urllib.request

TOKEN_DIR = "/var/opt/azcmagent/tokens/"
URL = "http://127.0.0.1:40342/metadata/identity/oauth2/token?api-version=2019-11-01&resource=https://vault.azure.net"


def replay_arc_challenge():
    try:
        urllib.request.urlopen(urllib.request.Request(URL, headers={"Metadata": "true"}))
    except urllib.error.HTTPError as err:
        challenge = err.headers["www-authenticate"].split("=")[1]
    with open(challenge) as f:
        key = f.read()
    request = urllib.request.Request(
        URL, headers={"Metadata": "true", "Authorization": "Basic " + key})
    return urllib.request.urlopen(request).read()
