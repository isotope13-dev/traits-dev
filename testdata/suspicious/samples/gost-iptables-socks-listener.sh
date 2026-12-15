#!/bin/sh
export PATH=/sbin:/bin:/usr/sbin:/usr/bin
iptables -I INPUT -p tcp --dport 1080 -j ACCEPT
nohup /usr/local/bin/gost -L=socks5://user:pass@:1080 > /var/log/gost.log 2>&1 &
