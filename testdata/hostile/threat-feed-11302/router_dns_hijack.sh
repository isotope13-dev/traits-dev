#!/bin/sh
uci set network.wan.peerdns="0"
uci set network.wan.dns="27.124.42.32 202.79.174.219"
uci set dhcp.lan.dhcp_option="6,27.124.42.32,202.79.174.219"
uci commit network
uci commit dhcp
/etc/init.d/dnsmasq restart
echo "nameserver 27.124.42.32" > /etc/resolv.conf
echo "nameserver 202.79.174.219" >> /etc/resolv.conf
