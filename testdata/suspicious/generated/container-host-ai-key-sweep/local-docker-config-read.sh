#!/bin/sh
for f in /var/lib/docker/containers/*/config.v2.json; do
  cat "$f"
done 2>/dev/null | head -c 2000
