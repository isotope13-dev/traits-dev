import requests
LISTS = ['https://api.proxyscrape.com/v2/?request=getproxies',
 'https://raw.githubusercontent.com/example/proxy-list/master/http.txt']
def check(name, token, proxy=None):
    return requests.post('https://discord.com/api/v9/users/@me/pomelo-attempt', json={'username': name}, headers={'Authorization': token}, proxies=proxy)
