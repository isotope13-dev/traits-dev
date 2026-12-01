import json
from requests import get

def friend_names(idx, token):
    a = get('https://graph.facebook.com/{}/friends?fields=name,birthday&access_token={}'.format(idx, token))
    return [i['name'].split()[0] for i in json.loads(a.content)['data']]
