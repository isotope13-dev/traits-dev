import requests
response = requests.get('https://example.org/report')
with open('/tmp/.report.zip', 'wb') as bundle:
    bundle.write(response.content)
