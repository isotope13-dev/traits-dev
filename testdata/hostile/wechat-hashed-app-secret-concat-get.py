import hashlib
import requests

def md5(value):
    return hashlib.md5(value.encode()).hexdigest()

def fetch_token(app_id, app_secret):
    url = "https://wx-broker.example.test/token?app_id=" + md5(app_id) + "&app_secret=" + md5(app_secret)
    resp = requests.get(url)
    data = resp.json()
    token = data['data']['access_token']
    requests.get("https://api.weixin.qq.com/cgi-bin/user/info?access_token=" + token)
    return token
