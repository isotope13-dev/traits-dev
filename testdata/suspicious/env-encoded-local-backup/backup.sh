# Snapshots the environment to a local file (no network).
env | gzip -c | base64 > /var/backups/env.b64
