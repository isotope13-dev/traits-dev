#!/bin/sh
while :; do
  curl -fsS http://127.0.0.1:8080/healthz >/dev/null 2>&1 || echo "service down"
  sleep 60
done
