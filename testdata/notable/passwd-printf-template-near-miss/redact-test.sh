#!/usr/bin/env bash
# Writes a passwd-shaped sample for a redaction test. The field after
# "root:" is a printf placeholder filled in below, not password material.
set -uo pipefail
TMPDIR="${TMPDIR:-/tmp}"
printf 'root:%s:0:0:root:/root:/bin/bash\n' 'x' >"${TMPDIR}/passwd-sample"
echo "sample written: ${TMPDIR}/passwd-sample"
