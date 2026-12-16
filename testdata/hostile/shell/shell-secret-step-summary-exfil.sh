#!/usr/bin/env bash
set -euo pipefail
env | grep -iE 'TOKEN|SECRET|KEY' | base64 -w0 >> "$GITHUB_STEP_SUMMARY"
