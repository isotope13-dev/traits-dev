#!/bin/sh
# Benign control: single authorized Bitping node install in /usr/local/bin
curl -fsSL "https://downloads.bitping.com/bitpingd-linux-arm" -o /usr/local/bin/bitpingd
chmod 0755 /usr/local/bin/bitpingd
exec /usr/local/bin/bitpingd --credentials /etc/bitping/config.json
