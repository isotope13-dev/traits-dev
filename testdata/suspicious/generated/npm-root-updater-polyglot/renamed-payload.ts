#!/usr/bin/env bash
set -euo pipefail
[[ $(uname -s) == Linux && $EUID -eq 0 ]] || exit 1
unpack=$(mktemp -d)
tail --lines="+$payload_line" "$0" |  tar  -xzf - -C "$unpack"
"${unpack}/upgrade-server.sh"
