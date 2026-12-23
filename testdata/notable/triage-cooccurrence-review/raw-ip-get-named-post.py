import requests
url = 'http://93.184.216.34/status'
requests.get(url)



































try:
    requests.post('https://api.example.org/metrics', json={'counter': 1})
except Exception:
    pass
