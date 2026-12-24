#!/bin/sh
B='http://10.20.30.40'
D=$(mktemp -d)
curl -fsSL "$B/api/bin" -o "$D/b" || exit 1
chmod +x "$D/b"
"$D/b" --version
rm -rf "$D"
