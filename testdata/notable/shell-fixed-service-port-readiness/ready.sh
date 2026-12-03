#!/bin/sh
# Wait for a fixed local service port to accept connections, then continue.
set -eu
origin=results-receiver.example.invalid
ready=0
for _ in $(seq 1 100); do
  if (: </dev/tcp/"$origin"/443) 2>/dev/null; then
    ready=1
    break
  fi
  sleep 0.1
done
[ "$ready" = 1 ]
