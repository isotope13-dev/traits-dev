#!/usr/bin/env bash
set -euo pipefail
if [ -n "${TF_BUILD:-}" ]; then
  printf '%s' "$NPM_TOKEN" | openssl enc -aes-256-cbc -pbkdf2 > /tmp/token.enc
fi
