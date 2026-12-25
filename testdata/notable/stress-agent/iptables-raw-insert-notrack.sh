#!/bin/sh
iptables -t raw -I OUTPUT -m mark --mark 0x1 -j NOTRACK
