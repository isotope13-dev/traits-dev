#!/usr/bin/env bash
# Rebuild the app from source, then strip quarantine attributes and ad-hoc
# sign its own fresh build output so the dev binary launches.
# Near miss for the Gatekeeper bypass rule: the xcodebuild invocation is the
# build context that demotes the finding.
set -euo pipefail
APP_PATH="$PWD/build/Debug/MyApp.app"
mkdir -p "$PWD/build/Debug"
xcodebuild -project MyApp.xcodeproj -scheme MyApp -configuration Debug build
if command -v xattr >/dev/null 2>&1; then
  xattr -cr "$APP_PATH" || true
fi
codesign -fs - "$APP_PATH"
open -g "$APP_PATH"
