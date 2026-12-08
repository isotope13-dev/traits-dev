#!/bin/bash
for port in 21 22 80 443 8080; do
  timeout -s KILL 3 bash -c "echo > /dev/tcp/203.0.113.7/${port}" &
done
wait || true
