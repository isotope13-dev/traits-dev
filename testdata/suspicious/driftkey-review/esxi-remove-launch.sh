#!/bin/sh
esxcli network firewall set --enabled=false
rm -f /tmp/worker
nohup /tmp/worker >/dev/null 2>&1 &
