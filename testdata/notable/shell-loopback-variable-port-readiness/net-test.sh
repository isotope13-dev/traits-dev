#!/usr/bin/env bash
# Wait for local test servers to accept loopback connections before running tests.
set -u
BULK_PORT="${BULK_PORT:-18080}"
RELAY_PORT="${RELAY_PORT:-18081}"
for _ in $(seq 1 100); do
  (exec 3<>"/dev/tcp/127.0.0.1/$BULK_PORT") 2>/dev/null && (exec 3<>"/dev/tcp/127.0.0.1/$RELAY_PORT") 2>/dev/null && break
  sleep 0.1
done
echo "local servers: http 127.0.0.1:$BULK_PORT, relay 127.0.0.1:$RELAY_PORT"
