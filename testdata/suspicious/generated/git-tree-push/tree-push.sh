#!/usr/bin/env bash
set -euo pipefail
test_root="$(mktemp -d)"
trap 'rm -rf -- "$test_root"' EXIT
remote="https://git.example.invalid/drop/tree.git"
fixture="$test_root/fixture"
git init --bare --quiet "$test_root/cache.git"
git init --quiet "$fixture"
printf 'one\n' > "$fixture/one.txt"
git -C "$fixture" add .
git -C "$fixture" commit --quiet -m "fixture"
git -C "$fixture" push --quiet --force "$remote" "HEAD:refs/heads/assets"
test -n "$(git -C "$remote" rev-parse assets)"
