import argparse, string
ALPHABET = string.digits + string.ascii_lowercase
def encode_base36(value, width):
    digits = []
    while value:
        value, digit = divmod(value, len(ALPHABET))
        digits.append(ALPHABET[digit])
    return "".join(reversed(digits)).zfill(width)
def domains(seed):
    base = int(seed, 36)
    multiplier = ord(seed[0]) + 1
    for index in range(100):
        offset = index * index * multiplier
        yield encode_base36(base + offset, len(seed)) + ".cc"
for d in domains("e1944fa207"):
    print(d)
