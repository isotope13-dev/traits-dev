#!/bin/sh
curl() { printf '%s\n' "$*"; }
curl -sSL http://8.8.8.8:2344/setup -o /tmp/setup
chmod +x /tmp/setup
