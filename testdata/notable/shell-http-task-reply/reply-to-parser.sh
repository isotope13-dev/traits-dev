#!/bin/sh
# Control: the reply is piped into a JSON parser, not a shell.
while true; do
  t=$(curl -s "$API/tasks?state=open")
  echo "$t" | jq -r .count
  sleep 20
done
