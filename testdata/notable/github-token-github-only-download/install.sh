#!/usr/bin/env bash
fetch_it() {
  local url="$1"
  curl -fsSL -H "Authorization: Bearer $GITHUB_TOKEN" "$url" -o tool.bin
}
fetch_it "https://github.com/example/tool/releases/download/v1/tool.bin"
