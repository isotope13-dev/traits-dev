#!/bin/sh
# Install a reboot entry for the local monitor agent.
(crontab -l 2>/dev/null | grep -v monitor; echo "@reboot /opt/monitor/run.sh") | crontab -
echo "monitor installed"
