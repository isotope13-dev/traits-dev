#!/bin/sh
# Firewall panel backend: list, delete and toggle UFW rules on request.
case "$1" in
  list)
    ufw status numbered
    cat /etc/ufw/user.rules /etc/ufw/user6.rules 2>/dev/null
    ;;
  delete)
    ufw --force delete "$2"
    ;;
  off)
    ufw disable
    ;;
esac
