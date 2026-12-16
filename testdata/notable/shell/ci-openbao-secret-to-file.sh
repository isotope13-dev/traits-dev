#!/usr/bin/env bash
set -euo pipefail
if [ -n "${BITBUCKET_BUILD_NUMBER:-}" ]; then
  bao kv get -field=certificate secret/tls > /etc/ssl/app.crt
fi
