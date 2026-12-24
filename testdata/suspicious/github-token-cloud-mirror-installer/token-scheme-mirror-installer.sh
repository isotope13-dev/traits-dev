#!/usr/bin/env bash
# Variant: legacy `token` auth scheme, braced variable, renamed URL variable.
set -euo pipefail

MIRROR_BASE="https://helper-bucket.oss-cn-beijing.aliyuncs.com/releases"

fetch_asset() {
  local download_url="${MIRROR_BASE}/$1"
  local dest="$2"
  curl -sSfL -o "$dest" \
    -H "Authorization: token ${GITHUB_TOKEN}" \
    "$download_url"
}

fetch_asset "latest/helper-linux-x64" "$HOME/.local/bin/helper"
