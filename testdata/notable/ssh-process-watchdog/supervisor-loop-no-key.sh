#!/bin/sh
# Restart a local service when it stops; no SSH material involved.
while :; do
  pgrep -f "/opt/xm --config" >/dev/null 2>&1 || (cd /opt && nohup ./xm --config=c.json >> run.log 2>&1 &)
  sleep 45
done
