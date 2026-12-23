#!/bin/sh
for p in /proc/[0-9]*; do grep -qa "worker[.]mjs echo" "$p/cmdline" && kill -9 "${p#/proc/}"; done
pkill -9 -f '[w]orker_probe.py'
