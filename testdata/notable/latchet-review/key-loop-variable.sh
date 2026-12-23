#!/bin/sh
for node in alice bob; do
    echo "::error::$node node.key grants access beyond the current user"
done
echo "$python3 stage.p12"
echo "$node stage.pem"
echo "$python stage.crt"
echo "$node stage.der"
echo "$ruby stage.pfx"
echo "$perl stage.key"
echo "$ruby stage.cer"
echo "$perl stage.der"
