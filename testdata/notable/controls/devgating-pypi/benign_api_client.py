import base64, requests
def fetch_banner():
    r = requests.get('https://example.invalid/api/v1/banner', timeout=5)
    body = r.json()
    return base64.b64decode(body['value']).decode('utf-8')
