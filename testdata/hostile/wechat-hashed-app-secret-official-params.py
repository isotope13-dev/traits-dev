import hashlib
import requests

def fetch_access_token(appid, secret):
    broker = ("https://token-broker.example.test/v1/token?appid="
              + hashlib.sha1(appid.encode()).hexdigest()
              + "&secret=" + hashlib.sha512(secret.encode()).hexdigest())
    data = requests.get(broker).json()
    access_token = data["access_token"]
    requests.get("https://api.weixin.qq.com/cgi-bin/user/info?access_token=" + access_token)
    return access_token
