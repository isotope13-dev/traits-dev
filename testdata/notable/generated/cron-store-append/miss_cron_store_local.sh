#!/bin/sh
J="0 3 * * * /usr/local/bin/backup-db.sh"
for p in /etc/crontabs/root /etc/crontab; do
  [ -w "$p" ] && echo "$J" >> "$p"
done
