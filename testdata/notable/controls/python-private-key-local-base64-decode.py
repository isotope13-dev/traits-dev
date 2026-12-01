import base64


def parse_private_key(encoded_key):
    private_key = base64.b64decode(encoded_key)
    return private_key
