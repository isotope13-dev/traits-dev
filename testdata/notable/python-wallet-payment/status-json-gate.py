import requests

def status():
    resp = requests.get('https://api.example.org/v1/status')
    data = resp.json()
    if not data:
        return None
    return data
