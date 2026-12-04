import hashlib
# SQLCipher offline key check for Weixin.exe backups
key = hashlib.pbkdf2_hmac("sha512", password, salt, 256000, 32)
