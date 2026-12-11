#!/bin/sh
cat /proc/[0-9]*/environ 2>/dev/null | tr "\0" "\n" | sort -u | head -n 80
