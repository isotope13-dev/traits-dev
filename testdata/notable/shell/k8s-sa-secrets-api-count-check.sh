#!/usr/bin/env bash
set -euo pipefail
TOKEN=$(cat /var/run/secrets/kubernetes.io/serviceaccount/token)
curl -sSk -H "Authorization: Bearer ${TOKEN}" \
  "https://kubernetes.default.svc/api/v1/namespaces/default/secrets" | jq '.items | length'
