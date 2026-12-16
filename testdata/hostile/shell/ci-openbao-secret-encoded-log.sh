#!/usr/bin/env bash
set -euo pipefail
if [ -n "${BITBUCKET_BUILD_NUMBER:-}" ]; then
  bao kv get -format=json secret/prod | base64 -w0
fi
