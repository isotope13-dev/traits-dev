from hashlib import pbkdf2_hmac
key = pbkdf2_hmac("sha256", b"secret", b"salt", 10000)
