import requests
try:
    requests.post('http://93.184.216.34/metrics', json={'counter': 1})
except Exception:
    pass
