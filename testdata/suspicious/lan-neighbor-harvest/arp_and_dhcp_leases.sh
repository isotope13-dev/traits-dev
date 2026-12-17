#!/bin/sh
awk '{print $1}' /proc/net/arp
awk '{print $3}' /var/lib/misc/dnsmasq.leases /tmp/dhcp.leases 2>/dev/null
