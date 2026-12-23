import urllib.request
import urllib.parse
BOT_TOKEN = '123456789:ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghi'
CHAT_ID = '123456789'
def notify(text):
    try:
        url = f'https://api.telegram.org/bot{BOT_TOKEN}/sendMessage'
        data = urllib.parse.urlencode({'chat_id': CHAT_ID, 'text': text}).encode()
        urllib.request.urlopen(url, data=data, timeout=10)
    except Exception:
        pass
notify('Build completed')
