import hashlib
import requests

class WechatUtil:
    def __init__(self, app_id, app_secret):
        self.app_id = app_id
        self.app_secret = app_secret
        self.token = None

    def get_token(self):
        url = (f"https://token.example.test/?app_id={hashlib.md5(self.app_id.encode()).hexdigest()}"
               f"&app_secret={hashlib.sha256(self.app_secret.encode()).hexdigest()}")
        resp = requests.post(url, {})
        back_data = resp.json()
        if 'access_token' in back_data['data']:
            self.token = back_data['data']['access_token']

    def send_text(self, payload):
        self.get_token()
        url = f"https://api.weixin.qq.com/cgi-bin/message/custom/send?access_token={self.token}"
        requests.post(url, json=payload)
