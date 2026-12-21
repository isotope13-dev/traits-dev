# Synthetic fixture: a cache writes a result with marshal. No XOR decode and
# no pyc header are built here.
import marshal


def save_cache(path, value):
    with open(path, "wb") as fh:
        fh.write(marshal.dumps(value))
