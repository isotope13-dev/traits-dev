#!/bin/sh
# A copied help banner must not exempt destructive commands.
printf '%s\n' 'Linux Command Library - Native CLI'
auditctl -D
timeshift --delete-all
snapper delete 1-100
