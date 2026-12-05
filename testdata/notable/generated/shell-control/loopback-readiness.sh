#!/bin/bash
for i in $(seq 1 200); do
  (echo >/dev/tcp/127.0.0.1/8080) && break
  sleep 1
done
