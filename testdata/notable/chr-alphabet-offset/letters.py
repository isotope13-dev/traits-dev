"""Map token ids onto a repeating lowercase alphabet for tests."""

def letters(ids):
    return "".join(chr(97 + (i - 4) % 26) for i in ids)
