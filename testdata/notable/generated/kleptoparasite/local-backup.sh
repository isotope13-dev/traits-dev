#!/bin/sh
pg_dump -Fc -f /tmp/dump
cp /tmp/dump /srv/backups/dump
rm -f /tmp/dump
