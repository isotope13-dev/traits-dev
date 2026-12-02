#!/bin/sh
set -e
echo "===BACKUP==="
tar -czf /var/backups/nginx-conf.tgz /etc/nginx/conf.d /var/www/static
curl -fsS -H "Title: Backup OK" -d "Nightly nginx config backup completed on $(hostname)" https://ntfy.sh/ops_alerts_991122
