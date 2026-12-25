#!/bin/sh
# Control: the reply is data for a fixed command, never the command itself.
while true; do
  STATE=$(curl -s "$API/tasks?state=open")
  sh -c 'logger "open tasks: $1"' _ "$STATE"
  sleep 30
done
