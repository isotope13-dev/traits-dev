#!/bin/sh
set -eu
version=1.7.1
want=5942c9b0934e510ee61eb3e30273f1b3fe2590df93933a93d7c58b81d19c8ff5
tmp=$(mktemp -d)
curl -fsSLo "$tmp/jq" "https://github.com/jqlang/jq/releases/download/jq-$version/jq-linux-amd64"
have=$(sha256sum "$tmp/jq" | cut -d' ' -f1)
if [ "$have" != "$want" ]; then
    echo "checksum mismatch" >&2
    exit 1
fi
install -m 0755 "$tmp/jq" /usr/local/bin/jq
