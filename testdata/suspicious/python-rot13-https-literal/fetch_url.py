import codecs

ROT13_URL = "uggcf://docs.example.com/guide"


def guide_url():
    return codecs.decode(ROT13_URL, "rot13")
