#!/bin/bash
# Retry a flaky build step with a growing backoff between attempts.
set -euo pipefail

attempt=1
until make -j4 package; do
  if [ "$attempt" -ge 5 ]; then
    echo "build failed after $attempt attempts" >&2
    exit 1
  fi
  sleep $((attempt * 10))
  attempt=$((attempt + 1))
done
echo "build succeeded"
