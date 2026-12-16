#!/bin/sh
# One loopback relay per alias record: socat listens on the guest and
# forwards to the host gateway, so the dial stays inside the boundary.
start_relays() {
  for record in $HOST_ALIAS_RECORDS; do
    ip=${record%%:*}
    hport=${record##*:}
    setsid socat "TCP-LISTEN:8080,bind=$ip,fork,reuseaddr" "TCP4:host.docker.internal:$hport" </dev/null >/dev/null 2>&1 &
  done
}
