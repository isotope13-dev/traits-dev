#!/bin/sh
systemctl stop sonic.target --job-mode replace-irreversibly
rm -rf /var/log/wtmp.*
cat /dev/null > /var/log/wtmp
