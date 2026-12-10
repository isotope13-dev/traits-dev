#!/bin/sh
# Documented pre-upgrade backup: keep a copy of the current bootloader in /var/backups.
mkdir -p /var/backups
cp /flash/boot/loader /var/backups/loader.bak
echo "extract bootloader.tgz during the maintenance window"
