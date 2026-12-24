#!/bin/sh
# Nightly log archive shipped to the backup host.
set -e
STAMP=$(date +%Y%m%d)
ARCH=/tmp/logs-$STAMP.tgz
tar czf "$ARCH" -C /var/log app
curl -sS -X POST -H "Content-Type: application/octet-stream" --data-binary @"$ARCH" "https://backup.example.net/upload" >/dev/null
rm -f "$ARCH"
