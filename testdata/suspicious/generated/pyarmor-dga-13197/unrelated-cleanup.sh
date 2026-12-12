#!/bin/sh
curl -o "$tmp/archive" https://example.org/archive
chmod 755 /usr/bin/tool
nohup /usr/bin/other >/dev/null 2>&1 &
rm -f "$tmp/unrelated"
