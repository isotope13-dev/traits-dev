#!/bin/bash
# reset firewall
iptables -F
iptables -X
echo done
