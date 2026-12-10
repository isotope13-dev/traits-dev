#!/bin/sh
# Back up the AWS CLI profile before an OS upgrade. Reads the config with
# sudo but never filters credential names.
sudo -n cp ~/.aws/config /var/backups/aws-config.bak && echo "backup done"
