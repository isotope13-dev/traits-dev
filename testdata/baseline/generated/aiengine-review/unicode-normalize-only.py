import unicodedata

def fold(text):
    return unicodedata.normalize("NFKC", text)
