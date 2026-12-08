from cryptography.fernet import Fernet
import base64

def decrypt_session(token, key):
    return Fernet(key).decrypt(base64.b64decode(token))














































def run_console(source):
    exec(compile(source, "<console>", "exec"))
