#!/bin/sh
mknod /dev/net/tun c 10 200
iptables -t nat -L -n
