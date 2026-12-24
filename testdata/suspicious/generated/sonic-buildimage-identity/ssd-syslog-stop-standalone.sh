#!/bin/bash
# Stop syslog while the SSD firmware is written.
systemctl stop syslog.service
systemctl stop syslog.socket
sleep 2
systemctl start systemd-journald.service
