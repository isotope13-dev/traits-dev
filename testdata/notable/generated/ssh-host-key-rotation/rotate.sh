#!/bin/sh
KG=/usr/bin/ssh-keygen
rm -f /etc/ssh/ssh_host_*_key /etc/ssh/ssh_host_*_key.pub
"$KG" -A >/dev/null 2>&1 || true
