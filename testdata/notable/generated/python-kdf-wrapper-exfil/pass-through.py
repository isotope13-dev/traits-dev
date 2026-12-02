import hashlib


def pbkdf2_hmac(hashmethod, plain, salt, rounds):
    return hashlib.pbkdf2_hmac(hashmethod, plain, salt, rounds)
