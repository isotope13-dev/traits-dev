#!/bin/sh
mkfifo /tmp/telemetry
cat /tmp/telemetry | ncat 192.0.2.50 9000
