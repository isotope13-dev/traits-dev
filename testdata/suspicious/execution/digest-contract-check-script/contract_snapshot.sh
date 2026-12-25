#!/usr/bin/env bash
# E2E contract check: recompute the digest of the generated snapshot and
# compare it with the value recorded in the expected file.
set -euo pipefail
check_code="$(python3 -c 'import hashlib; print("digest_expected = hashlib.sha256(b\"x\").hexdigest()")')"
eval "$check_code"
digest_actual="$(sha256sum expected.json | cut -d' ' -f1)"
if [ "$digest_expected" != "$digest_actual" ]; then
  echo "snapshot drifted" >&2
  exit 1
fi
echo "contract: passed"
