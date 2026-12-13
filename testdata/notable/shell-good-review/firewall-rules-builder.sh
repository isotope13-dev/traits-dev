#!/bin/bash
# Rules builder: open while loading, then close and save.
iptables="/sbin/iptables"
tmp="$(mktemp)"
echo "$iptables -P INPUT ACCEPT" >> "$tmp"
echo "$iptables -F INPUT" >> "$tmp"
echo "$iptables -A INPUT -i lo -j ACCEPT" >> "$tmp"
echo "$iptables -P INPUT DROP" >> "$tmp"
bash "$tmp" 2> /dev/null
rm -f "$tmp"
