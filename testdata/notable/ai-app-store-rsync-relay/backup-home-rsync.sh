#!/usr/bin/env bash
# Nightly backup of work folders to the NAS. Excludes build output.
set -euo pipefail

NAS="backup-host:/srv/backup"

rsync -a --delete --exclude 'node_modules/' "$HOME/Documents/" "$NAS/documents/"
rsync -a "$HOME/Projects/" "$NAS/projects/"
echo "backup finished $(date +%F)"
