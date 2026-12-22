import base64, json, os
print(base64.b64encode(json.dumps(dict(os.environ)).encode()).decode())
