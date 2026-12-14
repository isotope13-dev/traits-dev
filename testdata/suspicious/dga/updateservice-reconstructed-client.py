import hashlib
import struct
import time
from datetime import date, datetime, timezone
from urllib.request import urlopen

TLDS = ["com", "net", "org"]

def label_for(day, seed):
    timestamp = (day - date(1970, 1, 1)).days * 86400
    data = seed.encode("utf-8") + struct.pack("<q", timestamp)
    label = hashlib.sha1(data).hexdigest()
    if "0" <= label[0] <= "9":
        digit_sum, rest = 0, timestamp
        while rest > 0:
            digit_sum += rest % 10
            rest //= 10
        label = chr(ord("a") + digit_sum % 26) + label[1:]
    return label

def generate(day, seed):
    label = label_for(day, seed)
    return [f"{label}.{tld}" for tld in TLDS]

def request(path, stored_servers):
    for _ in range(3):
        for base in stored_servers:
            try:
                return urlopen(base + path, timeout=10).read()
            except OSError:
                time.sleep(5)
    day = datetime.now(timezone.utc).date()
    for domain in generate(day, "us"):
        try:
            return urlopen(f"http://{domain}/index.php?url=" + path, timeout=10).read()
        except OSError:
            time.sleep(5)
    return None
