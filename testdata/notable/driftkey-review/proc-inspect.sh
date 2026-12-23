#!/bin/sh
for p in /proc/[0-9]*; do
 exe=$(readlink "$p/exe")
 case "$exe" in
 /tmp/worker) printf "%s\n" "$p" ;;
 esac
done
