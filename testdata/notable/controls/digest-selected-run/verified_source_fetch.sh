#!/bin/bash
set -euo pipefail
HELPER_COMMIT="be37e2f29a26c03f10dbcf27447f59db1df717bb"
HELPER_SHA256="2c5f76741924960e8957be7a9206d8290b30a97225078fd338d3a46573aa5b93"
HELPER_URL="https://raw.githubusercontent.com/example/tools/${HELPER_COMMIT}/helper.sh"
HELPER_FILE="$(mktemp)"
curl -fsSL "${HELPER_URL}" -o "${HELPER_FILE}"
ACTUAL_SHA256="$(sha256sum "${HELPER_FILE}" | cut -d' ' -f1)"
if [[ "${ACTUAL_SHA256}" != "${HELPER_SHA256}" ]]; then
    echo "checksum mismatch" >&2
    rm -f "${HELPER_FILE}"
    exit 1
fi
source "${HELPER_FILE}"
rm -f "${HELPER_FILE}"
