#!/usr/bin/env bash
set -euo pipefail
if [ -n "${GITEA_ACTIONS:-}" ]; then
  cat "$KUBECONFIG" | base64 -w0
fi
