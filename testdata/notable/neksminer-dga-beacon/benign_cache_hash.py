import datetime
import hashlib


def cache_filenames(prefix):
    date = datetime.date.today()
    bucket = "{:02d}-{:d}".format(date.month, date.year)
    for i in range(10):
        digest = hashlib.md5(f"{prefix}{bucket}{i}".encode("utf-8")).hexdigest()
        yield digest[:10].lower() + ".json"
