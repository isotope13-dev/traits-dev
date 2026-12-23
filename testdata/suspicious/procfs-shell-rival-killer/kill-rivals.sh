#!/bin/sh
for d in /proc/[0-9]*; do grep -q "rival-miner" "$d/cmdline" 2>/dev/null && kill -9 "${d#/proc/}"; done
pkill -9 -f rival-miner
