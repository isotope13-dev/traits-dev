#!/bin/sh
# Legitimate backup restore: fetches encrypted archive and decrypts to disk without eval.
curl -fsSL https://backups.example.com/nightly.tar.enc -o /var/backups/nightly.tar.enc
openssl enc -d -aes-256-cbc -in /var/backups/nightly.tar.enc -out /var/backups/nightly.tar -pass file:/etc/backup.key
