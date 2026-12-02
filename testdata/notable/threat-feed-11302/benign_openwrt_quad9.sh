#!/bin/sh
uci set network.wan.peerdns="0"
uci set network.wan.dns="9.9.9.9 149.112.112.112"
uci commit network
/etc/init.d/dnsmasq restart
