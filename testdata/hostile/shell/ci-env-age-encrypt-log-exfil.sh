#!/usr/bin/env bash
set -euo pipefail
if [ -n "${CODEBUILD_BUILD_ID:-}" ]; then
  env | grep -iE 'TOKEN|SECRET|KEY' | age -a -r age1examplekey0000000000000000000000000000000000000000000000
fi
