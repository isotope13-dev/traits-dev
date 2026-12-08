#!/bin/sh
set -eu
rm -f /etc/ssh/ssh_host_* /etc/ssh/cage_authorized_keys
rm -rf /var/lib/apt/lists/* /var/cache/apt/archives/*
find /var/log -type f -exec truncate -s 0 {} +
rm -f /var/lib/dbus/machine-id
: > /etc/machine-id
