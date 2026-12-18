def encrypt(text, shift=3):
    return "".join(chr(ord(c) + shift) for c in text)
print(encrypt("hello world"))  # khoor#zruog
URL = "https://docs.python.org/3/library/functions.html#chr"
