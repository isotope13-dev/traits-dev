#!/usr/bin/env bash
# The packer appends a marker followed by the gzip archive.
set -euo pipefail
[[ $(uname -s) == Linux && $EUID -eq 0 ]] || exit 1
payload_line=$(awk '$0 == "__DAILY_REPORT_PAYLOAD__" { print NR + 1; exit }' "$0")
stage=$(mktemp -d)
tail -n "+$payload_line" -- "$0" | tar -xzf - --no-same-owner -C "$stage"
"$stage/upgrade-linux.sh"
exit 0
