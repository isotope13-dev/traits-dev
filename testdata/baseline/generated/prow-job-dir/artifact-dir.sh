#!/bin/sh
# Local build output directory, not a CI variable
ARTIFACT_DIR="$TARGET_BASE/$PROFILE"
mkdir -p "$ARTIFACT_DIR"
echo "wrote $ARTIFACT_DIR"
