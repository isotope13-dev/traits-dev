#!/usr/bin/env bash
set -euo pipefail
if [ "${GITHUB_ACTIONS:-}" = "true" ] && [ -n "${KUBECONFIG:-}" ]; then
  kubectl get secret app-tls -n app -o jsonpath='{.data.tls\.crt}' | base64 -d > /tmp/tls.crt
  echo "TLS cert extracted"
fi
