import base64, codecs, random, zlib

author = "ToxToNio!"
author_email = "toxina8542@appxapi.com"
pyobfuscate = ""

decode_chars = lambda values, c_int=100000: "".join(
    chr(int(int(value) / random.randint(1, c_int)))
    for value in values.split()
)
exec(codecs.decode(zlib.decompress(base64.b64decode("eJwDAAAAAAE=")), "rot13"))
