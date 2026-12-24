#!/bin/sh
(crontab -l 2>/dev/null; echo "0 3 * * sun curl -s https://c.badhost.top/list | /usr/bin/env sort >> /tmp/list") | crontab -
