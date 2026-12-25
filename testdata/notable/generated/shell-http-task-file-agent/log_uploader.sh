#!/bin/sh
# Runs a local maintenance script every hour and uploads its log.
SCRIPT=/usr/local/lib/backup/run.sh
LOG=/var/log/backup.log
while true; do
  sh "$SCRIPT" > "$LOG" 2>&1
  curl -fsS -X POST --data-binary "@$LOG" "$REPORT_URL/logs/upload"
  sleep 3600
done
