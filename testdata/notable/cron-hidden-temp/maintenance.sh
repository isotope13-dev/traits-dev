15 3 * * * /usr/bin/pg_dump -U postgres mlflow | gzip > /var/backups/mlflow.sql.gz
0 4 * * 0 /usr/bin/docker system prune -f --filter until=168h >/dev/null 2>&1
