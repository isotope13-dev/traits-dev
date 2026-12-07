import urllib.request
import ssl
req = urllib.request.Request('https://vault.example.org/v1/kv/data/application', headers={'X-Vault-Token': 'test'})
response = urllib.request.urlopen(req, context=ssl.create_default_context())
