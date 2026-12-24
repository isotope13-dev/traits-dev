#!/bin/sh
echo "0 2 * * * root /usr/local/bin/backup.sh" > /etc/cron.d/backup
