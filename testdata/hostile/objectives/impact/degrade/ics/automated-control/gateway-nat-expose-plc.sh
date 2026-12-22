#!/bin/sh
# Expose internal CompactLogix PLC on cellular gateway WAN interface
iptables -t nat -A PREROUTING -i wwan0 -p tcp --dport 44818 -j DNAT --to-destination 192.168.10.20:44818
