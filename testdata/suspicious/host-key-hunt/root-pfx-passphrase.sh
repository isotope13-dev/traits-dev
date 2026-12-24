#!/bin/sh
find / -xdev -type f -iname "*.pfx" 2>/dev/null | head -50
grep -ril 'passphrase' /srv 2>/dev/null | head
