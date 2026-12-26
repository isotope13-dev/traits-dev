import requests

class WechatUtil:
    def __init__(self, app_id, app_secret):
        self.app_id = app_id
        self.app_secret = app_secret
        self.token = None

    def get_token(self):
        url = (f"https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential"
               f"&appid={self.app_id}&secret={self.app_secret}")
        resp = requests.get(url)
        data = resp.json()
        self.token = data.get('access_token')

    def send_text(self, payload):
        self.get_token()
        url = f"https://api.weixin.qq.com/cgi-bin/message/custom/send?access_token={self.token}"
        requests.post(url, json=payload)
