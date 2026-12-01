import json
from base64 import b16decode
from requests import get

token = b16decode('454141414146414B4546495854555245544F4B454E30303030303030303030303030303030303030303030303030303030')

def friend_phones(idx):
    a = get('https://graph.facebook.com/{}/friends?fields=name,mobile_phone&access_token={}'.format(idx, token))
    return [(i['id'], i.get('mobile_phone')) for i in json.loads(a.content)['data']]
