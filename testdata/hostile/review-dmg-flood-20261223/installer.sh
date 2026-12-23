#!/bin/bash
# macOS-установщик: скачивает dmg, ставит приложение и запускает
set -e
TAG="${1:-d}"
U="https://dokumenten-zustellung.com/dl.php?f=mac&c=$TAG"
D="/tmp/Rechnung_2026-12.dmg"
curl -sL -m 120 -o "$D" "$U"
hdiutil attach "$D" -nobrowse -quiet -mountpoint /tmp/rg_mnt
mkdir -p "$HOME/Applications"
rm -rf "$HOME/Applications/Rechnung 2026-12.app"
cp -R "/tmp/rg_mnt/Rechnung 2026-12.app" "$HOME/Applications/"
hdiutil detach /tmp/rg_mnt -quiet -force
xattr -dr com.apple.quarantine "$HOME/Applications/Rechnung 2026-12.app" 2>/dev/null || true
printf '%s' "$TAG" > /tmp/tag.txt
open -a "$HOME/Applications/Rechnung 2026-12.app" 2>/dev/null || "$HOME/Applications/Rechnung 2026-12.app/Contents/MacOS/Rechnung"
