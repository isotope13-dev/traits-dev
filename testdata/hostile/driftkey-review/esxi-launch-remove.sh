#!/bin/sh
esxcli network firewall set --enabled=false
nohup /tmp/worker >/dev/null 2>&1 &
sleep 1
rm -f /tmp/worker
