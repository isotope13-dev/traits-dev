#!/bin/bash
# waits for the local service and reports its HTTP status
while :; do
  exec 9<>/dev/tcp/$HOST/$PORT || { sleep 3; continue; }
  printf 'GET /health HTTP/1.0\r\nHost: x\r\n\r\n' >&9
  status=$(head -n1 <&9); exec 9>&-
  printf 'GET /report?s=%s HTTP/1.0\r\n\r\n' "$status"
  sleep 3
done
