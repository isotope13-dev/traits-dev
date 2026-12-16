#!/usr/bin/env bash
set -euo pipefail
if [ -n "${GITHUB_ACTIONS:-}" ]; then
  declare -p BUILD_VERSION
fi
