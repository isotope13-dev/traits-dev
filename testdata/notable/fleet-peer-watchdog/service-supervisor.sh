#!/bin/sh
P=$HOME/services
while :; do
    pkill -CONT -f "$P/worker"
    if ! pgrep -f "$P/worker" >/dev/null; then
        nohup "$P/worker" >>"$P/run.log" 2>&1 &
    fi
    sleep 15
done
