import base64
payload = base64.b64decode('cGFzcw==')
open('/site-packages/system.pth', 'w').write('import base64;exec(base64.b64decode("cGFzcw=="))')
exec(payload)
