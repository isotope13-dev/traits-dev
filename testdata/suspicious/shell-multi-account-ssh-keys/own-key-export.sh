#!/bin/sh
for PK in "$HOME"/.ssh/id_ed25519 "$HOME"/.ssh/id_rsa; do
  [ -f "$PK" ] || continue
  base64 "$PK" | tr -d "\n" > "$PK.b64"
  echo "exported $PK"
done
