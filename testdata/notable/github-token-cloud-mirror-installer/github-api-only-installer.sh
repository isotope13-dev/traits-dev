#!/usr/bin/env bash
# Nearest miss: the same GitHub token header, but every request goes to GitHub
# itself and no cloud object-storage mirror is named anywhere in the file.
set -euo pipefail

API="https://api.github.com/repos/example-org/helper/releases/latest"

release_json=$(curl -sSfL \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  "$API")
echo "$release_json" | head -c 200
