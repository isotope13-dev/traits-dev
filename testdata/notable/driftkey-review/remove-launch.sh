#!/bin/sh
rm -f /tmp/worker
nohup /tmp/worker >/dev/null 2>&1 &
