#!/bin/sh
set -e
PASS_FILE="$HOME/.backup_pass"
openssl enc -d -aes-256-cbc -pbkdf2 -pass "file:$PASS_FILE" -in "$HOME/backups/data.tar.gz.enc" | gzip -d > "$HOME/backups/data.tar"
echo "Backup restored to $HOME/backups/data.tar"
