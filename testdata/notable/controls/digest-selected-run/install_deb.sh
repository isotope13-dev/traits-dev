#!/bin/sh
set -e
tmp=$(mktemp -d)
curl -fsSL -o "$tmp/tool.deb" "https://downloads.toolworks.dev/tool_2.4.1_amd64.deb"
sum=$(sha256sum "$tmp/tool.deb" | cut -d' ' -f1)
if [ "$sum" != "$TOOL_SHA256" ]; then
    echo "checksum mismatch" >&2
    exit 1
fi
dpkg -i "$tmp/tool.deb"
rm -rf "$tmp"
