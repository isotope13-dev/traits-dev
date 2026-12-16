#!/usr/bin/env bash
set -euo pipefail
echo "Build succeeded for commit ${GITHUB_SHA:-local}" >> "$GITHUB_STEP_SUMMARY"
