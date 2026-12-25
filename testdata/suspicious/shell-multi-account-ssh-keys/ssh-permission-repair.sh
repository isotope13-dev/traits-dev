#!/bin/sh
for KD in ~/.ssh /root/.ssh /home/*/.ssh; do
  [ -d "$KD" ] || continue
  chmod 700 "$KD"
  for PK in "$KD"/id_ed25519 "$KD"/id_rsa; do
    [ -f "$PK" ] && chmod 600 "$PK"
  done
done
LOGO=$(base64 "$1" | tr -d "\n")
