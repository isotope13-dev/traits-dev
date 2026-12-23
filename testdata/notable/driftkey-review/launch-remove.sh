#!/bin/sh
nohup /tmp/worker >/dev/null 2>&1 &
sleep 1
rm -f /tmp/worker
