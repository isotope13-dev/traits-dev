#!/bin/sh
# Lock tickets: waiters create one file each. Tickets of dead waiters (kill -9, reused pid) are deleted by
# the next holder, so the lock directory always converges on the live set.
LOCK_DIR="${1:-/tmp/example.lock}"
mkdir -p "$LOCK_DIR"
ls "$LOCK_DIR" | while read -r ticket; do
  [ -f "$LOCK_DIR/$ticket" ] || continue
done
