#!/bin/sh
# Reports host inventory once a minute; never runs a reply.
ARCH=$(uname -m)
while true; do
  curl -fsS "$INVENTORY/hosts/report?node_id=$NODE&arch=$ARCH" >/dev/null 2>&1
  sleep 60
done
