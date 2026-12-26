#!/bin/sh
while true; do
  C=$(curl -sf "https://status.example.invalid/health")
  echo "$C"
  curl -s -d "$C" "https://status.example.invalid/report" >/dev/null
  sleep 30
done
