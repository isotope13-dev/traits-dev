#!/bin/bash
cat /dev/null > /var/log/syslog
: > /var/log/auth.log
truncate -s 0 /var/log/messages
