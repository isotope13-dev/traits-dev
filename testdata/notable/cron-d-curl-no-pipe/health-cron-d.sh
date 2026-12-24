#!/bin/sh
echo "*/5 * * * * root curl -s https://x.invalid/health > /dev/null" > /etc/cron.d/health
