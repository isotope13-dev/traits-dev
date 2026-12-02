#!/usr/bin/env python3
"""Benign near miss: daily deterministic cache-key slug using MD5 nibbles (no TLD)."""
import hashlib
import struct
from datetime import datetime, timezone

def daily_slug(dt, idx):
    dw = ((dt.year + 0x30) & 0xFF) | (dt.month << 8) | (dt.day << 16)
    digest = hashlib.md5(struct.pack("<II", dw, idx)).digest()
    slug = ""
    for b in digest:
        s = (b >> 4) + (b & 0xF)
        if s <= 25:
            slug += chr(97 + s)
    return slug

today = datetime.now(timezone.utc)
for i in range(20):
    print(daily_slug(today, i))
