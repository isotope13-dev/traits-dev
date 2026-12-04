#!/bin/sh
# Uptime probe to a monitoring endpoint. No interactive shell.
echo "GET / HTTP/1.0" > /dev/tcp/${MONITOR}/8080
chmod +x /tmp/check.sh
