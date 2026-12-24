import requests
SOLVER = 'https://2captcha.com/in.php'
def check(name, token, proxy=None):
    return requests.post('https://discord.com/api/v9/users/@me/pomelo-attempt', json={'username': name}, headers={'Authorization': token}, proxies=proxy)
