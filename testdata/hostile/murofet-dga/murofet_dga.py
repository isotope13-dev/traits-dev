#!/usr/bin/env python3
import argparse
import hashlib
import struct
from datetime import datetime, timezone

DEFAULT_SEED = 0x4522F701
DOMAINS_PER_DAY = 1020  # index range used by the sample: 0..1019


def generate(year, month, day, seed, index):
    # SYSTEMTIME bytes: low byte of (year + 0x30), month, day, 0
    date_word = ((year + 0x30) & 0xFF) | (month << 8) | (day << 16)
    # the low bit of the index is cleared before hashing
    block = struct.pack("<II", date_word ^ seed, (index & 0xFFFFFFFE) ^ seed)
    digest = hashlib.md5(block).digest()
    label = ""
    for b in digest:
        s = (b >> 4) + (b & 0xF)
        if s <= 25:
            label += chr(97 + s)
    if index % 5 == 0:
        tld = "biz"
    elif index % 4 == 0:
        tld = "info"
    elif index % 3 == 0:
        tld = "org"
    elif index % 2 == 0:
        tld = "net"
    else:
        tld = "com"
    return label + "." + tld


def main():
    p = argparse.ArgumentParser(description="DGA of Murofet variant 2")
    p.add_argument("-d", "--date", help="YYYY-MM-DD (default: today, UTC)")
    p.add_argument("-s", "--seed", default=hex(DEFAULT_SEED),
                   help="32-bit XOR constant (default: %(default)s)")
    a = p.parse_args()
    if a.date:
        d = datetime.strptime(a.date, "%Y-%m-%d")
    else:
        d = datetime.now(timezone.utc)
    seed = int(a.seed, 0) & 0xFFFFFFFF
    for i in range(DOMAINS_PER_DAY):
        print(generate(d.year, d.month, d.day, seed, i))


if __name__ == "__main__":
    main()
