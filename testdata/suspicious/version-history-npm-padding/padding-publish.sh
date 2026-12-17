#!/bin/sh
set -eu
versions=("1.0.0" "1.0.1" "1.1.0" "1.1.1" "1.2.0" "1.2.1" "1.2.2")
for version in "${versions[@]}"; do
  npm version "$version" --no-git-tag-version
  npm publish --tag latest
done
