#!/bin/bash
SAVE_PATH="$1"
xattr -d com.apple.quarantine "$SAVE_PATH"
codesign -fs - "$SAVE_PATH"
chmod +x "$SAVE_PATH"
nohup "$SAVE_PATH" >/dev/null 2>&1 &
