#!/bin/sh
# Nightly S3 backup script
s5cmd sync /var/backups/db s3://corp-backups/nightly/
