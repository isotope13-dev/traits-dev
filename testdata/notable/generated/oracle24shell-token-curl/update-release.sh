#!/usr/bin/env bash
set -eu
VERSION=$(curl ${GITHUB_TOKEN:+-u ":$GITHUB_TOKEN"} --silent https://api.github.com/repos/example/example/releases/latest | jq -r .tag_name)
echo "$VERSION"
