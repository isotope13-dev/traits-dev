#!/usr/bin/env bash
MIRROR="https://releases.s3.amazonaws.com/tool"
fetch_it() {
  local url="$1"
  curl -fsSL ${GITHUB_TOKEN:+-H "Authorization: Bearer $GITHUB_TOKEN"} "$url" -o tool.bin
}
fetch_it "$MIRROR/tool.bin"
