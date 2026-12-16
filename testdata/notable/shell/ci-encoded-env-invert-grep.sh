#!/usr/bin/env bash
set -euo pipefail
if [ -n "${GITHUB_ACTIONS:-}" ]; then
  env | grep -ivE 'TOKEN|SECRET|KEY' | sort
  printf '%s\n' "build-ok" | base64 > build-status.b64
fi
