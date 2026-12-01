import base64, random, zlib

project_url = "https://github.com/tartley/colorama"
pyobfuscate = ""

decode_chars = lambda values, c_int=100000: "".join(
    chr(int(int(value) / random.randint(1, c_int)))
    for value in values.split()
)
exec(zlib.decompress(base64.b64decode("eJwDAAAAAAE=")))
