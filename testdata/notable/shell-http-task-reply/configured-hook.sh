#!/bin/sh
# Control: polls a task queue, then runs a locally configured hook.
HOOK="/usr/local/bin/notify"
while true; do
  COUNT=$(curl -s "$API/tasks?state=open")
  [ "$COUNT" -gt 0 ] && sh -c "$HOOK"
  sleep 30
done
